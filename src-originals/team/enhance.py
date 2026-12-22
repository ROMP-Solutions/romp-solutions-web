"""Upscale (Real-ESRGAN x4) + partial face restoration (GFPGAN 1.4) of the originals."""
import sys, numpy as np, cv2, torch
from spandrel import ModelLoader
S = sys.argv[1]
torch.set_grad_enabled(False)
esr = ModelLoader().load_from_file(f'{S}/models/RealESRGAN_x4plus.pth').eval()
gfp = ModelLoader().load_from_file(f'{S}/models/GFPGANv1.4.pth').eval()
TEMPLATE = np.float32([[192.98, 239.95], [318.90, 240.19], [256.63, 314.02], [201.26, 371.41], [313.09, 371.15]])
EYES = {'antonin': [(185, 85), (225, 86)], 'simon': [(242.5, 210), (329, 216)]}  # measured on the originals

def to_t(bgr): return torch.from_numpy(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32) / 255).permute(2, 0, 1)[None]
def to_np(t): return cv2.cvtColor((t[0].permute(1, 2, 0).clamp(0, 1).numpy() * 255).round().astype(np.uint8), cv2.COLOR_RGB2BGR)

for name, w in (('antonin', 0.7), ('simon', 0.6)):
    src = cv2.imread(f'{S}/{name}-orig.jpg')
    up = to_np(esr(to_t(src)))
    if name == 'simon':  # his source was already a cutout: soften ESRGAN's painterly texture with a plain resize
        lz = cv2.resize(src, (up.shape[1], up.shape[0]), interpolation=cv2.INTER_LANCZOS4)
        up = cv2.addWeighted(up, 0.6, lz, 0.4, 0)
    cv2.imwrite(f'{S}/out/{name}-esr.png', up)
    ep = np.float32(EYES[name]) * 4
    M = cv2.estimateAffinePartial2D(ep, TEMPLATE[:2])[0]
    crop = cv2.warpAffine(up, M, (512, 512), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT)
    out = gfp.model(to_t(crop) * 2 - 1)[0]
    rest = to_np((out + 1) / 2)
    # keep the original colours: match restored face to the source crop (Lab mean/std inside the face ellipse)
    fm = np.zeros((512, 512), np.uint8); cv2.ellipse(fm, (256, 290), (150, 190), 0, 0, 360, 1, -1)
    rl, cl = cv2.cvtColor(rest, cv2.COLOR_BGR2LAB).astype(np.float32), cv2.cvtColor(crop, cv2.COLOR_BGR2LAB).astype(np.float32)
    for ch in range(3):
        rm, rs = rl[..., ch][fm > 0].mean(), rl[..., ch][fm > 0].std()
        cm, cs = cl[..., ch][fm > 0].mean(), cl[..., ch][fm > 0].std()
        rl[..., ch] = (rl[..., ch] - rm) * (cs / rs if ch == 0 else 1) + cm
    rest = cv2.cvtColor(np.clip(rl, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)
    cv2.imwrite(f'{S}/out/{name}-gfp-crop.png', np.hstack([crop, rest]))
    Mi = cv2.invertAffineTransform(M)
    H, W = up.shape[:2]
    back = cv2.warpAffine(rest, Mi, (W, H), flags=cv2.INTER_LANCZOS4)
    mask = np.zeros((512, 512), np.float32)
    cv2.ellipse(mask, (256, 270), (170, 200), 0, 0, 360, 1, -1)
    mask = cv2.GaussianBlur(mask, (0, 0), 40)
    m = cv2.warpAffine(mask, Mi, (W, H))[..., None] * w
    res = (up * (1 - m) + back * m).round().astype(np.uint8)
    cv2.imwrite(f'{S}/out/{name}-enh.png', res)
print('ok')
