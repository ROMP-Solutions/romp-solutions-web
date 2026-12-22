/**
 * 3D scéna loga ROMP (běží ve workeru na OffscreenCanvas). Díly z geometrie LOGO (logo.ts):
 *  - bílé P: vytažený tvar se zkosením, při scrollu se otočí o 360°;
 *  - červené proudy: N tenkých trubiček (jedna geometrie, jeden draw call), které jako proudy vody krouží proti
 *    otáčení P kolem jeho dolní části, vlní se, pak oběhnou před písmeno a stáhnou se do středu nohy R;
 *  - noha R: před dobarvením neviditelná; červená plocha (kruh ∩ tvar nohy, počítaná ve workeru, stejný materiál
 *    jako hotové čelo) se rozlije ze středu ke krajům, proudy v ní mizí; pak ji nahradí vytažená 3D noha.
 *    Hotová noha = přesná barva značky.
 * Dráha je sdílená s 2D vrstvami (motionAt v logo.ts). Přední stěny hotových dílů = emissive v barvě značky
 * (bez tone mappingu), boky a proudy stínuje světlo a prostředí (RoomEnvironment).
 * Kamera je nastavená tak, aby se hotové logo ve 3D krylo s 2D vrstvami (canvas = výřez LOGO.view + 20 % na každou
 * stranu, přední stěna v rovině z = 0). Kreslí jen při změně; dokud proudy tečou, vlní se i bez scrollu.
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Shape, Path, ExtrudeGeometry, BufferGeometry, BufferAttribute,
  DynamicDrawUsage, Mesh, MeshStandardMaterial, Group, Color, PMREMGenerator,
  DirectionalLight, SRGBColorSpace, NoToneMapping, Vector3, MathUtils, IcosahedronGeometry,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LOGO, K, motionAt } from './logo';

type State = { p: number; mx: number; my: number; w: number; h: number; dpr: number; mobile: boolean; visible: boolean };
export type SceneApi = { state: (s: State) => void };

const [CX, CY] = LOGO.center;
const v = (pt: readonly [number, number]): [number, number] => [(pt[0] - CX) / K, (CY - pt[1]) / K];
const DEPTH = 0.32;
/** s = o kolik zkosení rozšíří obrys do stran: 0,022 (~4 px) zúžilo mezeru pod bříškem P na polovinu 2D (10. kolo) */
const BEVEL = { t: 0.03, s: 0.008 };
/** canvas přesahuje výřez loga o 20 % na každou stranu (LogoStage.astro: inset -20 %) */
const BLEED = 1.4;
const FOV = 28;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => { const t = clamp01(x); return t * t * (3 - 2 * t); };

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
  // otvor opačným směrem než obrys: ExtrudeGeometry směr děr u obrysu po směru hodin neopravuje → stěny otvoru
  // by měly normály dovnitř, backface culling by je skryl a díra by vypadala namalovaná
  h.moveTo(...v(P.hole.from));
  h.lineTo(...v(P.hole.end));
  const [hx, hy] = v(P.hole.c);
  h.lineTo(hx, hy - P.hole.r / K);
  h.absarc(hx, hy, P.hole.r / K, -Math.PI / 2, Math.PI / 2, false);
  h.closePath();
  s.holes.push(h);
  return s;
}
function shapeR() {
  const s = new Shape();
  const L = LOGO.shape.r;
  s.moveTo(...v(L.start));
  s.lineTo(...v(L.flat));
  const [ax, ay] = v(L.arc.c), [ex, ey] = v(L.arc.end);
  s.absarc(ax, ay, L.arc.r / K, -Math.PI / 2, Math.atan2(ey - ay, ex - ax), false);
  for (const pt of L.foot) s.lineTo(...v(pt));
  s.closePath();
  return s;
}

/**
 * Barva červených dílů = přesně #FF3355 (Tony 2026-11-29: „růžová, světlejší než logo“). Příčina: lineární
 * #FF3355 ≈ (1, 0,03, 0,09) – cokoli navíc (emisivita > 1, bílé odlesky prostředí, silné světlo na difuzní barvě)
 * ořízne kanál R na 1 a zvedne G / B → barva bledne do růžova. Hlavní viník: spekulární odlesk dielektrika
 * (F0 = 0,04) je BÍLÝ (změřeno: čelo #FF5B70 i s emisivitou 1 a slabým envMap). Proto červené díly = metalness 1:
 * kov nemá difuzní složku a odlesk má barvu `color` → odstín zůstane červený. Čelo: color černá + metalness 1 =
 * žádný odlesk, jen emisivní #FF3355 (přesně). Boky a proudy: color = násobek červené (odlesky v jejím odstínu)
 * + emisivita tak, aby součet nepřetekl 1. Stejný MeshStandardMaterial = žádný nový program shaderu.
 * Boky matné (rough 0,85, slabý envMap): lesklé boky dávaly světlou růžovou linku na horní hraně nohy; k a emisivita
 * nižší než u kapky, aby bok zůstal tmavší než čelo (hloubka).
 */
const RED = { side: { k: 0.45, emissive: 0.3, env: 0.2, rough: 0.85 }, stream: { k: 0.9, emissive: 0.6, env: 0.35, rough: 0.32 }, drop: { k: 0.55, emissive: 0.45, env: 0.2, rough: 0.85 } };

/** vytažený díl s pivotem v těžišti; přední stěna v z = 0; red = červený díl (barva hlídaná proti přetečení) */
function part(shape: Shape, pivot: readonly [number, number], color: string, mobile: boolean, red = false) {
  const geo = new ExtrudeGeometry(shape, {
    depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL.t, bevelSize: BEVEL.s,
    bevelSegments: mobile ? 2 : 4, curveSegments: mobile ? 20 : 40,
  });
  const [px, py] = v(pivot);
  geo.translate(-px, -py, -(DEPTH + BEVEL.t));
  const c = new Color(color);
  const cap = new MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: 1, roughness: 0.34, metalness: red ? 1 : 0, envMapIntensity: 0.55 });
  const side = red
    ? new MeshStandardMaterial({
      color: c.clone().multiplyScalar(RED.side.k), emissive: c, emissiveIntensity: RED.side.emissive,
      roughness: RED.side.rough, metalness: 1, envMapIntensity: RED.side.env,
    })
    : new MeshStandardMaterial({ color: c.clone().multiplyScalar(0.5), roughness: 0.6, metalness: 0.05, envMapIntensity: 0.7 }) // boky tmavší než čelo, jinak hloubka (i otvoru) splyne;
  const mesh = new Mesh(geo, [cap, side]);
  const home = new Vector3(px, py, 0);
  mesh.position.copy(home);
  return { mesh, home, cap, side };
}

/**
 * Proudy: N trubiček po M bodech, průřez K vrcholů. Středová čára se počítá v každém snímku (update), z ní
 * prstence (rámec z tečny a osy y). Souřadnice skupiny (stejné jako díly).
 * Na začátku je jen kapka; proudy z ní vytečou čelem napřed (emerge) a krouží kolem osy P.
 * Bez průniku písmenem: poloměr víru > nejvzdálenější bod dříku od osy otáčení P (√(0,81² + 0,35²) ≈ 0,88 + náklon),
 * osa víru jede s P do hloubky (axisZ = pZ); při sbíhání proud nejdřív oběhne PŘED písmeno (swing) a teprve odtud
 * se stáhne do středu nohy (vedle dříku a pod obloukem, mimo P).
 */
const TAU = Math.PI * 2;
function streams(color: string, mobile: boolean) {
  const N = mobile ? 5 : 7, M = mobile ? 36 : 52, KR = 6;
  const verts = N * M * KR;
  const pos = new BufferAttribute(new Float32Array(verts * 3), 3).setUsage(DynamicDrawUsage);
  const nor = new BufferAttribute(new Float32Array(verts * 3), 3).setUsage(DynamicDrawUsage);
  const idx: number[] = [];
  for (let s = 0; s < N; s++) for (let m = 0; m < M - 1; m++) for (let j = 0; j < KR; j++) {
    const a = (s * M + m) * KR + j, b = (s * M + m) * KR + ((j + 1) % KR);
    const c = a + KR, d = b + KR;
    idx.push(a, b, c, b, d, c); // normála ven (rámec N, B = T × N)
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', pos);
  geo.setAttribute('normal', nor);
  geo.setIndex(idx);
  const col = new Color(color);
  // jeden typ materiálu pro celou scénu (MeshStandard, bez vlastních shaderů a ořezu) = jeden program: překlad
  // shaderů v GPU procesu (ANGLE / D3D) při startu blokoval i hlavní vlákno stránky (Lighthouse TBT)
  // odstín = přesně barva značky: emisivní + difuzní složka jsou násobky téže barvy (viz RED), odlesky slabé
  const mat = new MeshStandardMaterial({
    color: col.clone().multiplyScalar(RED.stream.k), emissive: col, emissiveIntensity: RED.stream.emissive,
    roughness: RED.stream.rough, metalness: 1, envMapIntensity: RED.stream.env,
  });
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;

  // kapka matná (bez lesklých bodů), stejný typ materiálu = žádný nový program shaderu
  const dropMat = new MeshStandardMaterial({
    color: col.clone().multiplyScalar(RED.drop.k), emissive: col, emissiveIntensity: RED.drop.emissive,
    roughness: RED.drop.rough, metalness: 1, envMapIntensity: RED.drop.env,
  });
  // kapka na začátku (vlní se měřítkem v JS), proudy z ní vytečou
  const drop = new Mesh(new IcosahedronGeometry(0.26, mobile ? 3 : 5), dropMat);

  // osa víru = osa otáčení P (x = pivot P, z = pZ), výška = pás dolní části P; cíl = střed nohy R
  const [pcx] = v(LOGO.pivot.p);
  const [, rcy] = v(LOGO.pivot.r);
  const [rcx] = v(LOGO.pivot.r); // střed nohy R = cíl proudů
  const rcz = -(DEPTH + BEVEL.t) / 2;
  const cfg = Array.from({ length: N }, (_, i) => ({
    phase: (i / N) * 1.1,
    r: 1.1 + 0.05 * Math.sin(i * 2.3),
    y: rcy + 0.12 + ((i + 0.5) / N - 0.5) * 0.62,
    len: 1.5 + 0.45 * ((i * 0.618) % 1),
    delay: N > 1 ? (i / (N - 1)) * 0.35 : 0,
    s: (i + 0.5) / N,
  }));
  const mid = cfg[Math.floor(N / 2)];
  const line = new Float32Array(M * 3);
  const rad = new Float32Array(M);
  const T = new Vector3(), Nn = new Vector3(), Bn = new Vector3(), UP = new Vector3(0, 1, 0);
  const dropAt = new Vector3();

  /** kapka = čelo prostředního proudu v okamžiku startu (theta0, axisZ0) */
  const setDrop = (theta0: number, axisZ0: number) => {
    const ang = theta0 + mid.phase;
    dropAt.set(pcx + mid.r * Math.cos(ang), mid.y, axisZ0 - mid.r * Math.sin(ang));
  };

  /** grow = jak moc je noha vyplněná (proudy v ní mizí); vrací, zda je ještě něco vidět */
  const update = (theta: number, form: number, grow: number, time: number, vel: number, emerge: number, axisZ: number) => {
    let any = false;
    const ds = Math.max(0.001, 1 - smooth(emerge * 1.25));
    drop.visible = ds > 0.01;
    drop.position.copy(dropAt);
    drop.scale.set(ds * (1 + 0.06 * Math.sin(time * 2.3)), ds * (1 + 0.06 * Math.sin(time * 1.9 + 1)), ds * (1 + 0.05 * Math.sin(time * 3.1 + 2)));
    cfg.forEach((c, s) => {
      const f = clamp01((form - c.delay) / 0.65);
      const w1Base = f * 2, w2Base = (f * 2 - 1) * 1.5;
      for (let m = 0; m < M; m++) {
        const u = m / (M - 1); // 0 = čelo proudu, 1 = konec
        // vír: čelo jde s klesajícím úhlem, zbytek proudu za ním
        let ang = theta + c.phase + u * c.len * (1 + 0.25 * vel);
        // swing: proud oběhne (dál po směru toku, po válci víru) před písmeno
        const af = -Math.PI / 2 + 0.55 - u * 1.0;
        const w1 = smooth(w1Base - u * 0.5);
        ang -= ((((ang - af) % TAU) + TAU) % TAU) * w1;
        const R = c.r * (1 + 0.04 * Math.sin(u * 5 + time * 1.5 + s));
        let hx = pcx + R * Math.cos(ang);
        let hz = axisZ - R * Math.sin(ang);
        let hy = c.y + (0.05 * Math.sin(u * 7 - time * 2.2 + s * 1.3) + 0.035 * Math.sin(ang * 2)) * (1 - 0.5 * w1);
        // vytečení z kapky: čelo první, konec proudu poslední
        const ew = smooth(emerge * 1.6 - u * 0.6);
        hx = dropAt.x + (hx - dropAt.x) * ew;
        hy = dropAt.y + (hy - dropAt.y) * ew;
        hz = dropAt.z + (hz - dropAt.z) * ew;
        // z oblouku před písmenem do středu nohy (čelo první); po cestě drží před P (z +)
        const w2 = smooth(w2Base - u * 0.5);
        const x = hx + (rcx - hx) * w2, y = hy + (rcy - hy) * w2;
        const z = hz + (rcz - hz) * w2 + 0.3 * Math.sin(Math.PI * w2);
        line[m * 3] = x; line[m * 3 + 1] = y; line[m * 3 + 2] = z;
        const taper = smooth(u / 0.08) * (1 - 0.6 * u) * ew;
        const r = 0.04 * taper * (1 - 0.85 * w2) * (1 - grow); // stažené proudy zeslábnou a ve vyplněné noze zmizí
        rad[m] = r;
        if (r > 0.001) any = true;
      }
      // prstence
      for (let m = 0; m < M; m++) {
        const m0 = Math.max(0, m - 1), m1 = Math.min(M - 1, m + 1);
        T.set(line[m1 * 3] - line[m0 * 3], line[m1 * 3 + 1] - line[m0 * 3 + 1], line[m1 * 3 + 2] - line[m0 * 3 + 2]);
        if (T.lengthSq() < 1e-10) T.set(1, 0, 0);
        T.normalize();
        Nn.crossVectors(T, UP);
        if (Nn.lengthSq() < 1e-6) Nn.set(1, 0, 0);
        Nn.normalize();
        Bn.crossVectors(T, Nn).normalize();
        for (let j = 0; j < KR; j++) {
          const a = (j / KR) * TAU, ca = Math.cos(a), sa = Math.sin(a);
          const ox = Nn.x * ca + Bn.x * sa, oy = Nn.y * ca + Bn.y * sa, oz = Nn.z * ca + Bn.z * sa;
          const vi = (s * M + m) * KR + j;
          pos.setXYZ(vi, line[m * 3] + ox * rad[m], line[m * 3 + 1] + oy * rad[m], line[m * 3 + 2] + oz * rad[m]);
          nor.setXYZ(vi, ox, oy, oz);
        }
      }
    });
    pos.needsUpdate = true;
    nor.needsUpdate = true;
    return any || drop.visible;
  };
  return { mesh, drop, update, setDrop };
}

/**
 * Dobarvení čela nohy: tvar nohy (horní hrana = oblouk podél bříška P, tedy konkávní) ořezaný kruhem o poloměru r
 * se středem v těžišti nohy (Sutherland–Hodgman: ořezávat se musí konvexním tvarem, proto kruhem), vějíř
 * trojúhelníků ze středu (výsledek ořezu je hvězdicový kolem těžiště). Souřadnice dílu (pivot = těžiště, čelo v z = 0); plocha leží těsně před čelem.
 */
function legFill(pivot: readonly [number, number], mat: MeshStandardMaterial) {
  const SEG = 64;
  const [px, py] = v(pivot);
  let poly = shapeR().getPoints(24).map((q) => [q.x - px, q.y - py] as [number, number]);
  // orientace proti směru hodinových ručiček (vnitřek vlevo od hrany)
  const area = poly.reduce((a, [x, y], i) => { const [x2, y2] = poly[(i + 1) % poly.length]; return a + x * y2 - x2 * y; }, 0);
  if (area < 0) poly = poly.reverse();
  const rMax = Math.max(...poly.map(([x, y]) => Math.hypot(x, y)));
  const MAXN = SEG + poly.length + 8;
  const MAXV = MAXN * 3;
  const pos = new BufferAttribute(new Float32Array(MAXV * 3), 3).setUsage(DynamicDrawUsage);
  const nor = new BufferAttribute(new Float32Array(MAXV * 3), 3);
  for (let i = 0; i < MAXV; i++) nor.setXYZ(i, 0, 0, 1);
  const geo = new BufferGeometry();
  geo.setAttribute('position', pos);
  geo.setAttribute('normal', nor);
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.position.z = 0.002;
  const inside = (a: number[], b: number[], q: number[]) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) >= 0;
  const cut = (a: number[], b: number[], p1: number[], p2: number[]) => {
    const dx1 = b[0] - a[0], dy1 = b[1] - a[1], dx2 = p2[0] - p1[0], dy2 = p2[1] - p1[1];
    const t = (dx1 * (p1[1] - a[1]) - dy1 * (p1[0] - a[0])) / (dy1 * dx2 - dx1 * dy2);
    return [p1[0] + dx2 * t, p1[1] + dy2 * t];
  };
  /** f = 0 → nic, 1 → celé čelo */
  const set = (f: number) => {
    const r = f * rMax * 1.02;
    mesh.visible = f > 0.001;
    if (!mesh.visible) return;
    // noha je nahoře konkávní → ořezává se noha kruhem (kruh je konvexní), ne naopak
    let out: number[][] = poly;
    const at = (i: number) => { const a = ((i % SEG) / SEG) * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r]; };
    for (let e = 0; e < SEG && out.length; e++) {
      const a = at(e), b = at(e + 1);
      const inp = out;
      out = [];
      for (let i = 0; i < inp.length; i++) {
        const cur = inp[i], prev = inp[(i + inp.length - 1) % inp.length];
        const ci = inside(a, b, cur), pi = inside(a, b, prev);
        if (ci) { if (!pi) out.push(cut(a, b, prev, cur)); out.push(cur); } else if (pi) out.push(cut(a, b, prev, cur));
      }
    }
    const n = Math.min(out.length, MAXN);
    for (let i = 0; i < n; i++) {
      const q = out[i], w = out[(i + 1) % n];
      pos.setXYZ(i * 3, 0, 0, 0);
      pos.setXYZ(i * 3 + 1, q[0], q[1], 0);
      pos.setXYZ(i * 3 + 2, w[0], w[1], 0);
    }
    geo.setDrawRange(0, n * 3);
    pos.needsUpdate = true;
  };
  return { mesh, set };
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
  const rim = new DirectionalLight(0xffffff, 0.8);
  rim.position.set(4, -1, -3);
  scene.add(rim);

  const camera = new PerspectiveCamera(FOV, 0.9, 0.1, 50);
  // střed výřezu LOGO.view (ne středu loga) → hotové 3D logo sedí na 2D vrstvách
  const [vx, vy, vw, vh] = LOGO.view;
  const [cx, cy] = v([vx + vw / 2, vy + vh / 2]);
  const dist = ((vh / K) * BLEED) / 2 / Math.tan(MathUtils.degToRad(FOV / 2));
  camera.position.set(cx, cy, dist);
  camera.lookAt(cx, cy, 0);

  const mobile = m.mobile; // detail geometrie podle zařízení při startu
  const group = new Group();
  scene.add(group);
  const P = part(shapeP(), LOGO.pivot.p, m.colors.p, mobile);
  const R = part(shapeR(), LOGO.pivot.r, m.colors.r, mobile, true);
  const S = streams(m.colors.r, mobile);
  group.add(P.mesh, R.mesh, S.mesh, S.drop);
  // noha: před dobarvením není vidět nic; červená plocha (kruh ∩ tvar nohy) se rozlije ze středu do krajů,
  // po úplném dobarvení ji nahradí plná 3D noha (čelo na stejném místě → přechod není vidět, přibydou jen boky)
  const fill = legFill(LOGO.pivot.r, R.cap);
  group.add(fill.mesh);
  // úhel víru = motionAt.theta (sdílený s 2D) + posun: kapka na začátku vpravo před P (úhel čela 1,75π)
  const k0 = motionAt(0);
  const THETA_OFF = 1.75 * Math.PI - k0.theta - 0.55;
  S.setDrop(k0.theta + THETA_OFF, k0.pZ);


  const target: State = { p: 1, mx: 0, my: 0, w: 0, h: 0, dpr: 1, mobile: false, visible: true };
  const cur = { p: -1, mx: 0, my: 0 };
  let size = '';
  let frames = 0;
  let running = false;
  let lastT = 0;
  let time = 0;

  /** vrací true, dokud proudy tečou (pak se kreslí i bez scrollu) */
  const pose = (p: number) => {
    const k = motionAt(p);
    // P: otočka o 360° z hloubky
    P.mesh.position.copy(P.home);
    P.mesh.position.z += k.pZ - 0.05 * k.bump;
    P.mesh.rotation.set(k.pRotX, k.pRotY, 0);
    // pointer náklon celé skupiny (desktop), víc u hotového loga
    const tilt = 0.35 + 0.65 * p;
    group.rotation.set(cur.my * 0.28 * tilt, cur.mx * 0.4 * tilt, 0);
    group.updateMatrixWorld();
    // noha: čelo se dobarví kruhově od středu ke krajům (fill), pak plná 3D noha
    const done = k.fill >= 0.999;
    R.mesh.visible = done;
    R.mesh.position.set(R.home.x, R.home.y, R.home.z + 0.1 * k.bump);
    fill.mesh.position.set(R.home.x, R.home.y, R.home.z + 0.002);
    fill.set(done ? 0 : k.fill);
    // (dřív záblesk emisivity 1,3 při dosednutí: přetečení kanálu R → růžová; dosed nese jen posun bump)
    // proudy
    const flowing = k.fill < 0.999;
    S.mesh.visible = flowing && S.update(k.theta + THETA_OFF, k.form, k.fill, time, k.vel, k.emerge, k.pZ);
    if (!flowing) S.drop.visible = false;
    // odlesky prostředí na přední stěně jen během pohybu; hotové logo = přesné barvy značky (#F4F3EF, #FF3355)
    const glare = 0.04 + 0.5 * (1 - clamp01((p - 0.78) / 0.2));
    P.cap.envMapIntensity = glare;
    // červené čelo (i dobarvování nohy, stejný materiál) je černý kov = bez odlesků, jen přesná emisivní #FF3355
    return flowing;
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
    time += dt;
    resize();
    const flowing = pose(cur.p);
    renderer.render(scene, camera);
    if (frames++ === 0) post({ type: 'frame' });
    // proudy se vlní i v klidu; hotové logo stojí (kreslí se jen při změně)
    if (settled && !flowing) { running = false; lastT = 0; return; }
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
