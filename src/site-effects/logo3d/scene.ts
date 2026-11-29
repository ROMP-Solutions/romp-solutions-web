/**
 * 3D scéna loga ROMP (běží ve workeru na OffscreenCanvas). Dva vytažené díly z geometrie LOGO (logo.ts):
 * bílé P a červený tah. Přední stěna dílu = přesná barva značky (emissive, bez tone mappingu), boky a zkosení
 * stínuje světlo a prostředí (RoomEnvironment) → hloubka. Kamera je nastavená tak, aby se hotové logo ve 3D
 * krylo s 2D vrstvami (canvas = výřez LOGO.view + 20 % na každou stranu, přední stěna v rovině z = 0).
 * Kreslí jen při změně: dotahuje průběh a náklon k cíli (1 − e^(−12·dt)), pak stojí.
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Shape, Path, ExtrudeGeometry, Mesh, MeshStandardMaterial, Group,
  Color, PMREMGenerator, DirectionalLight, SRGBColorSpace, NoToneMapping, Vector3, MathUtils,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LOGO } from './logo';

type State = { p: number; mx: number; my: number; w: number; h: number; dpr: number; mobile: boolean; visible: boolean };
export type SceneApi = { state: (s: State) => void };

const K = 30; // jednotek SVG na 1 jednotku světa
const [CX, CY] = LOGO.center;
const v = (pt: readonly [number, number]): [number, number] => [(pt[0] - CX) / K, (CY - pt[1]) / K];
const DEPTH = 0.32;
const BEVEL = { t: 0.03, s: 0.022 };
/** canvas přesahuje výřez loga o 20 % na každou stranu (LogoStage.astro: inset -20 %) */
const BLEED = 1.4;
const FOV = 28;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const inOut3 = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

function shapeP() {
  const P = LOGO.shape.p;
  const s = new Shape();
  s.moveTo(...v(P.stem[0]));
  s.lineTo(...v(P.stem[1]));
  const [bx, by] = v(P.bowl.c);
  s.absarc(bx, by, P.bowl.r / K, Math.PI / 2, -Math.PI / 2, true);
  for (const pt of P.foot) s.lineTo(...v(pt));
  s.closePath();
  const h = new Path();
  h.moveTo(...v(P.hole.from));
  h.lineTo(...v(P.hole.to));
  const [hx, hy] = v(P.hole.c);
  h.absarc(hx, hy, P.hole.r / K, Math.PI / 2, -Math.PI / 2, true);
  h.lineTo(...v(P.hole.end));
  h.closePath();
  s.holes.push(h);
  return s;
}
function shapeR() {
  const s = new Shape();
  LOGO.shape.r.forEach((pt, i) => (i ? s.lineTo(...v(pt)) : s.moveTo(...v(pt))));
  s.closePath();
  return s;
}

/** vytažený díl s pivotem v těžišti; přední stěna v z = 0 */
function part(shape: Shape, pivot: readonly [number, number], color: string, mobile: boolean) {
  const geo = new ExtrudeGeometry(shape, {
    depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL.t, bevelSize: BEVEL.s,
    bevelSegments: mobile ? 2 : 4, curveSegments: mobile ? 20 : 40,
  });
  const [px, py] = v(pivot);
  geo.translate(-px, -py, -(DEPTH + BEVEL.t));
  const c = new Color(color);
  const cap = new MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: 1, roughness: 0.34, metalness: 0, envMapIntensity: 0.55 });
  const side = new MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.05, envMapIntensity: 1 });
  const mesh = new Mesh(geo, [cap, side]);
  const home = new Vector3(px, py, 0);
  mesh.position.copy(home);
  return { mesh, home, cap };
}

export function startScene(m: { canvas: OffscreenCanvas; colors: typeof LOGO.colors; mobile: boolean }, post: (msg: unknown) => void): SceneApi {
  const renderer = new WebGLRenderer({ canvas: m.canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NoToneMapping;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 4, 5);
  scene.add(key);

  const camera = new PerspectiveCamera(FOV, 0.9, 0.1, 50);
  // střed výřezu LOGO.view (ne středu loga) → hotové 3D logo sedí na 2D vrstvách
  const [vx, vy, vw, vh] = LOGO.view;
  const [cx, cy] = v([vx + vw / 2, vy + vh / 2]);
  const dist = ((vh / K) * BLEED) / 2 / Math.tan(MathUtils.degToRad(FOV / 2));
  camera.position.set(cx, cy, dist);
  camera.lookAt(cx, cy, 0);

  const mobile = m.mobile; // detail geometrie (segmenty) podle zařízení při startu
  const group = new Group();
  scene.add(group);
  const P = part(shapeP(), LOGO.pivot.p, m.colors.p, mobile);
  const R = part(shapeR(), LOGO.pivot.r, m.colors.r, mobile);
  group.add(P.mesh, R.mesh);

  // dráhy: start → konec (konec = home, rotace 0)
  const pStart = { pos: new Vector3(-0.36, 0.04, -0.9), rot: new Vector3(0.12, -1.0, 0.05) };
  const rStart = { pos: new Vector3(0.72, -0.3, 0.75), rot: new Vector3(0.85, -1.25, 0.95) };
  const rCtrl = new Vector3(0.85, 0.35, 0.7); // oblouk letu tahu (kontrolní bod Bézierovy křivky, relativně k home)
  const tmp = new Vector3();

  const target: State = { p: 1, mx: 0, my: 0, w: 0, h: 0, dpr: 1, mobile: false, visible: true };
  const cur = { p: -1, mx: 0, my: 0 };
  let size = '';
  let frames = 0;
  let running = false;
  let lastT = 0;

  const pose = (p: number) => {
    // P: z hloubky a z profilu do čela
    const tp = smoother(clamp01(p / 0.8));
    P.mesh.position.copy(P.home).addScaledVector(pStart.pos, 1 - tp);
    P.mesh.rotation.set(pStart.rot.x * (1 - tp), pStart.rot.y * (1 - tp), pStart.rot.z * (1 - tp));
    // tah: kvadratická Bézierova křivka start → kontrolní bod → home
    const tr = inOut3(clamp01((p - 0.08) / 0.8));
    const a = (1 - tr) * (1 - tr), b = 2 * (1 - tr) * tr;
    tmp.copy(rStart.pos).multiplyScalar(a).addScaledVector(rCtrl, b);
    R.mesh.position.copy(R.home).add(tmp);
    R.mesh.rotation.set(rStart.rot.x * (1 - tr), rStart.rot.y * (1 - tr), rStart.rot.z * (1 - tr));
    // zacvaknutí (0.86 → 1): tah dosedne, P se lehce „prohne“, červená krátce zjasní
    const bump = Math.sin(clamp01((p - 0.86) / 0.14) * Math.PI);
    R.mesh.position.z += 0.1 * bump;
    P.mesh.position.z -= 0.05 * bump;
    R.cap.emissiveIntensity = 1 + 0.3 * bump;
    // odlesky prostředí na přední stěně jen během letu; hotové logo = přesné barvy značky (#F4F3EF, #FF3355)
    const glare = 0.04 + 0.5 * (1 - clamp01((p - 0.78) / 0.2));
    P.cap.envMapIntensity = glare;
    R.cap.envMapIntensity = glare;
    // náklon za myší (desktop), víc u hotového loga
    const tilt = 0.35 + 0.65 * p;
    group.rotation.set(cur.my * 0.28 * tilt, cur.mx * 0.4 * tilt, 0);
  };

  const resize = () => {
    const key = `${target.w}x${target.h}@${target.dpr}`;
    if (key === size || !target.w || !target.h) return;
    size = key;
    renderer.setPixelRatio(target.dpr);
    renderer.setSize(target.w, target.h, false);
    camera.aspect = target.w / target.h;
    camera.updateProjectionMatrix();
  };

  const raf: (cb: (t: number) => void) => void = (self as unknown as { requestAnimationFrame?: (cb: (t: number) => void) => number }).requestAnimationFrame?.bind(self)
    ?? ((cb) => setTimeout(() => cb(performance.now()), 16));

  const tick = (t: number) => {
    const dt = lastT ? Math.min(0.1, (t - lastT) / 1000) : 1 / 60;
    lastT = t;
    if (!target.visible) { running = false; lastT = 0; return; }
    const k = 1 - Math.exp(-12 * dt);
    if (cur.p < 0) cur.p = target.p; // první snímek bez dojezdu
    cur.p += (target.p - cur.p) * k;
    cur.mx += (target.mx - cur.mx) * k;
    cur.my += (target.my - cur.my) * k;
    const settled = Math.abs(target.p - cur.p) < 0.0005 && Math.abs(target.mx - cur.mx) < 0.001 && Math.abs(target.my - cur.my) < 0.001;
    if (settled) { cur.p = target.p; cur.mx = target.mx; cur.my = target.my; }
    resize();
    pose(cur.p);
    renderer.render(scene, camera);
    if (frames++ === 0) post({ type: 'frame' });
    if (settled) { running = false; lastT = 0; return; }
    raf(tick);
  };
  const kick = () => { if (!running) { running = true; raf(tick); } };

  return {
    state(s) {
      Object.assign(target, s);
      kick();
    },
  };
}
