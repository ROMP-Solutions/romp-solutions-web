"""Enhanced cutout -> portrait on the page background (#16171B), no hard edge, no accent colour."""
import sys, numpy as np, cv2
from PIL import Image, ImageFilter
S = sys.argv[1]
N = 960
BG = np.array([0x16, 0x17, 0x1B], np.float32)          # --bg, exact
SPOT = np.array([0x28, 0x2A, 0x32], np.float32)        # soft light behind the head
EYE_DIST, EYE_Y = 0.125, 0.38
# eyes in enhanced (4x) coordinates
P = {'antonin': [(185, 85), (225, 86)], 'simon': [(242.5, 210), (329, 216)]}

def background():
    y, x = np.mgrid[0:N, 0:N].astype(np.float32) / N
    d = np.sqrt((x - 0.5) ** 2 + ((y - 0.40) * 1.05) ** 2) / 0.44
    t = np.clip(1 - d, 0, 1); t = t * t * (3 - 2 * t)     # smoothstep -> exactly 0 well inside the frame
    return BG + (SPOT - BG) * t[..., None]

def grade(rgb, a, face_box, target, chroma=1.0):
    """Pull face skin to a common exposure / white balance (Lab), applied to the whole subject."""
    lab = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).astype(np.float32)
    x0, y0, x1, y1 = face_box
    f = lab[y0:y1, x0:x1].reshape(-1, 3).mean(0)
    L = lab[..., 0] / 255
    g = np.log(target[0] / 255) / np.log(max(f[0], 1) / 255)  # gamma that maps face L to target L
    g = 1 + (g - 1) * 0.6
    lab[..., 0] = np.clip(L ** g * 255, 0, 255)
    lab[..., 1] += (target[1] - f[1]) * 0.5
    lab[..., 2] += (target[2] - f[2]) * 0.5
    lab[..., 1:] = (lab[..., 1:] - 128) * chroma + 128
    return cv2.cvtColor(np.clip(lab, 0, 255).astype(np.uint8), cv2.COLOR_LAB2RGB)

def extend_torso(layer, bottom):
    """Continue the hoodie below the photo's bottom edge along the shoulder slope (Simon's photo ends at the collar)."""
    al = layer[..., 3]
    rows = range(bottom - 60, bottom - 8)
    L, R, Y = [], [], []
    for r in rows:
        xs = np.where(al[r] > 128)[0]
        if len(xs): L.append(xs[0]); R.append(xs[-1]); Y.append(r)
    pl, pr = np.polyfit(Y, L, 1), np.polyfit(Y, R, 1)
    band = layer[bottom - 40:bottom - 8]
    m = band[..., 3] > 200
    px = band[..., :3][m]
    px = px[px.mean(1) < 70]
    col = np.percentile(px, 35, axis=0)
    rng = np.random.default_rng(7)
    start = bottom - 34
    for r in range(start, N):
        l, rr = int(np.polyval(pl, r)), int(np.polyval(pr, r))
        l, rr = max(l, 0), min(rr, N - 1)
        k = min(1, (r - start) / 28)
        shade = col * (1 - 0.18 * (r - start) / (N - start))
        noise = rng.normal(0, 1.6, (rr - l + 1, 1))
        fill = np.clip(shade + noise, 0, 255)
        layer[r, l:rr + 1, :3] = layer[r, l:rr + 1, :3] * (1 - k) + fill * k if k < 1 else fill
        edge = np.ones(rr - l + 1)
        e = 3
        edge[:e] = np.linspace(0.3, 1, e); edge[-e:] = np.linspace(1, 0.3, e)
        layer[r, l:rr + 1, 3] = np.maximum(layer[r, l:rr + 1, 3] * (1 - k), 255 * edge * k) if k < 1 else 255 * edge
    return layer

def subject(name):
    im = Image.open(f'{S}/out/{name}-enh-cut.png').convert('RGBA')
    (lx, ly), (rx, ry) = [(x * 4, y * 4) for x, y in P[name]]
    s = EYE_DIST * N / np.hypot(rx - lx, ry - ly)
    w, h = round(im.width * s), round(im.height * s)
    im = im.resize((w, h), Image.LANCZOS)
    ex, ey = (lx + rx) / 2 * s, (ly + ry) / 2 * s
    dx, dy = round(N / 2 - ex), round(EYE_Y * N - ey)
    canvas = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    canvas.alpha_composite(im, (max(dx, 0), max(dy, 0)), (max(-dx, 0), max(-dy, 0)))
    layer = np.array(canvas, np.float32)
    bottom = dy + h
    if bottom < N - 2:
        layer = extend_torso(layer, bottom - 1)
    rgb = layer[..., :3].astype(np.uint8); a = layer[..., 3]
    # face box just under the eyes (cheeks + nose)
    cx, cy, ed = N / 2, EYE_Y * N, EYE_DIST * N
    box = (int(cx - ed * 0.7), int(cy + ed * 0.15), int(cx + ed * 0.7), int(cy + ed * 0.9))
    rgb = grade(rgb, a, box, TARGET[name], CHROMA[name])
    # matte: shrink a hair and feather, repaint edge pixels with inner colour (no halo of the old background)
    am = Image.fromarray(a.astype(np.uint8))
    core = np.array(am.point(lambda v: 255 if v > 250 else 0).filter(ImageFilter.MinFilter(7)), np.float32)[..., None] / 255
    a2 = np.array(am.filter(ImageFilter.MinFilter(ERODE[name])).filter(ImageFilter.GaussianBlur(1.3)), np.float32)
    rv = rgb.astype(np.float32)
    num = cv2.GaussianBlur(rv * core, (0, 0), 6); den = cv2.GaussianBlur(core, (0, 0), 6)[..., None]
    inner = num / np.maximum(den, 1e-3)
    we = cv2.GaussianBlur(1 - core[..., 0], (0, 0), 1.5)[..., None]
    rv = rv * (1 - we) + np.minimum(rv, inner) * we
    # soft rim light from above so the black hoodie separates from the dark page
    ero = cv2.GaussianBlur(cv2.erode(a2, np.ones((9, 9), np.uint8)), (0, 0), 5)
    rim = np.clip(a2 - ero, 0, 255) / 255
    yy = np.linspace(1, 0, N, dtype=np.float32)[:, None] ** 0.6
    dark = np.clip(1 - rv.mean(2) / 90, 0, 1)
    rv = rv + (rim * dark * yy[:, 0][:, None])[..., None] * np.array([150, 155, 168], np.float32) * 0.22
    # dissolve the torso into the page towards the bottom
    ys = np.arange(N, dtype=np.float32)[:, None]
    f0, f1 = FADE[name]
    fade = np.clip((N * f1 - ys) / (N * (f1 - f0)), 0, 1); fade = fade * fade * (3 - 2 * fade)
    a2 = a2 * fade
    return np.clip(rv, 0, 255), a2 / 255

ERODE = {'antonin': 3, 'simon': 5}
FADE = {'antonin': (0.66, 0.96), 'simon': (0.62, 0.86)}
CHROMA = {'antonin': 1.0, 'simon': 1.12}
def face_lab(name):
    im = np.array(Image.open(f'{S}/out/{name}-enh.png').convert('RGB'))
    (lx, ly), (rx, ry) = [(x * 4, y * 4) for x, y in P[name]]
    ed = np.hypot(rx - lx, ry - ly); cx, cy = (lx + rx) / 2, (ly + ry) / 2
    crop = im[int(cy + ed * .15):int(cy + ed * .9), int(cx - ed * .7):int(cx + ed * .7)]
    return cv2.cvtColor(crop, cv2.COLOR_RGB2LAB).reshape(-1, 3).astype(np.float32).mean(0)
fa, fs = face_lab('antonin'), face_lab('simon')
mid = (fa + fs) / 2; mid[0] = 142
print('face Lab', fa.round(1), fs.round(1), '->', mid.round(1))
TARGET = {'antonin': mid, 'simon': mid}
# transparent output: light behind the head and the soft shadow are semi-transparent layers,
# so the portrait sits on whatever the section paints under it
y, x = np.mgrid[0:N, 0:N].astype(np.float32) / N
d = np.sqrt((x - 0.5) ** 2 + ((y - 0.40) * 1.05) ** 2) / 0.44
t = np.clip(1 - d, 0, 1); t = t * t * (3 - 2 * t)
light_a = t * float((SPOT[0] - BG[0]) / (255 - BG[0]))
for name in ('antonin', 'simon'):
    rgb, a = subject(name)
    r = np.sqrt((x - 0.5) ** 2 + (y - 0.5) ** 2)
    vig = np.clip((0.5 - r) / 0.09, 0, 1); a = a * vig * vig * (3 - 2 * vig)
    sh = np.roll(cv2.GaussianBlur(a, (0, 0), N * 0.03), int(N * 0.015), 0) * 0.35
    # layer 1: light (white) ; layer 2: shadow (black) over it ; layer 3: subject
    col = np.full((N, N, 3), 255, np.float32); al = light_a.copy()
    al2 = sh + al * (1 - sh); col = (col * (al * (1 - sh))[..., None]) / np.maximum(al2, 1e-6)[..., None]; al = al2
    al3 = a + al * (1 - a)
    col = (rgb * a[..., None] + col * (al * (1 - a))[..., None]) / np.maximum(al3, 1e-6)[..., None]
    rgba = np.dstack([np.clip(col, 0, 255), np.clip(al3 * 255, 0, 255)]).round().astype(np.uint8)
    Image.fromarray(rgba, 'RGBA').save(f'{S}/out/{name}-v3.png', optimize=True)
sheet = Image.new('RGBA', (1000, 500), (0x16, 0x17, 0x1B, 255))
for i, n in enumerate(('antonin', 'simon')):
    sheet.alpha_composite(Image.open(f'{S}/out/{n}-v3.png').resize((480, 480), Image.LANCZOS), (10 + 500 * i, 10))
sheet.convert('RGB').save(f'{S}/out/sheet-v3.jpg', quality=92)
