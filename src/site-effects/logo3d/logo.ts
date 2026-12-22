/**
 * Geometrie loga ROMP (zdroj: romp-doplnek.svg, viewBox 0 0 120 120). Jediný zdroj pro 2D (Logo.astro,
 * LogoStage.astro, favicon) i 3D (scene.ts vytáhne stejné tvary). Bez importů: čte ho i worker.
 *
 *  P  bílé  #F4F3EF  dřík 30.84–48.12 × 25.44–94.56, oblouk r 20.52 kolem (58.92, 45.96), otvor r 6.48 kolem (55.68, 45.96)
 *  R  červená noha #FF3355: horní hrana kopíruje bříško P s mezerou 3.24 (oblouk r 23.76 kolem (58.92, 45.96))
 */
export const LOGO = {
  /** výřez kolem loga (x, y, w, h) – stejný pro obě vrstvy 2D, aby seděly přes sebe */
  view: [24, 20, 72, 80] as const,
  p: 'M30.84 25.44H58.92A20.52 20.52 0 0 1 58.92 66.48H48.12V94.56H30.84ZM48.12 39.48V52.44H55.68A6.48 6.48 0 0 0 55.68 39.48Z',
  r: 'M52.33 69.72H58.92A23.76 23.76 0 0 0 70.67 66.61L90.24 94.56H69.72Z',
  colors: { p: '#F4F3EF', r: '#FF3355', bg: '#16171B' },
  /** střed loga (bbox 30.84–90.24 × 25.44–94.56) */
  center: [60.54, 60] as const,
  /** těžiště dílů pro otáčení (transform-origin 2D, pivot 3D) */
  pivot: { p: [55.14, 60] as const, r: [71.21, 81.75] as const },
  /** body pro 3D (souřadnice SVG, y dolů) */
  shape: {
    p: {
      stem: [[30.84, 25.44], [58.92, 25.44]] as const,
      bowl: { c: [58.92, 45.96] as const, r: 20.52 },
      foot: [[48.12, 66.48], [48.12, 94.56], [30.84, 94.56]] as const,
      hole: { from: [48.12, 39.48] as const, to: [55.68, 39.48] as const, c: [55.68, 45.96] as const, r: 6.48, end: [48.12, 52.44] as const },
    },
    // noha: horní hrana kopíruje bříško P (stejný střed, r + mezera 3,24), sklon 0,7 beze změny
    r: {
      start: [52.33, 69.72] as const, flat: [58.92, 69.72] as const,
      arc: { c: [58.92, 45.96] as const, r: 23.76, end: [70.67, 66.61] as const },
      foot: [[90.24, 94.56], [69.72, 94.56]] as const,
    },
  },
};

/** jednotek SVG na 1 jednotku světa 3D scény */
export const K = 30;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/**
 * Dráha složení loga podle průběhu p (0 → 1), sdílená 3D scénou (scene.ts) i 2D vrstvami (index.ts).
 * Jednotky světa (1 = K jednotek SVG), osa y nahoru, z ke kameře; posuny tahu jsou relativně k jeho domovu.
 *  0 – 0,72  P se otočí o 360° (+ dorovnání náklonu) a přiblíží se z hloubky
 *  0 – 0,18  na začátku je jen červená kapka, proudy z ní vytečou
 *  0 – 0,7   červené proudy (jako voda) krouží PROTI směru otáčení P kolem jeho dolní části (theta = úhel čela
 *            proudů, klesá; P se točí s rostoucím úhlem)
 *  0,42 – 0,72 proudy oběhnou před písmeno a stáhnou se do středu nohy R (form; čelo dřív než konec), mizí
 *  0,62 – 0,88 ze středu nohy R se kruhově rozlije červená do jejího tvaru (fill); před tím noha není vidět
 *  0,9 – 1   zacvaknutí (krátký dosed)
 * 2D vrstvy (bez WebGL) proudy nemají: tah oběhne P po stejné dráze (ox, oy, oz) a dosedne.
 */
export function motionAt(p: number) {
  const tp = smoother(clamp01(p / 0.72));
  const x = clamp01(p / 0.7);
  const to = smoother(x);
  const vel = (30 * x * x * (1 - x) * (1 - x)) / 1.875; // rychlost oběhu 0 → 1 → 0
  const form = clamp01((p - 0.42) / 0.3);
  const fill = smoother(clamp01((p - 0.62) / 0.26));
  const loose = 1 - smoother(form);
  // P se otáčí s rostoucím úhlem, proudy s klesajícím → tečou proti němu (1,25 otáčky)
  const theta = 2.5 * Math.PI * (1 - to);
  const dx = (LOGO.pivot.r[0] - LOGO.pivot.p[0]) / K; // vzdálenost nohy od osy P
  const rx = dx * (1 + 0.32 * loose);
  const rz = 0.62 * loose;
  return {
    pRotX: 0.04 * (1 - tp),
    pRotY: -(2 * Math.PI + 0.4) * (1 - tp),
    pZ: -0.45 * (1 - tp),
    theta,
    /** proudy vytékají z kapky (0 = jen kapka) */
    emerge: smoother(clamp01(p / 0.18)),
    vel,
    form,
    fill,
    // 2D tah (bez WebGL): oběh kolem P a dosednutí
    ox: rx * Math.cos(theta) - dx,
    oy: (0.1 * Math.sin(2 * theta) + 0.05) * loose,
    oz: -rz * Math.sin(theta),
    stretch: 1 + 0.3 * vel * loose,
    bump: Math.sin(clamp01((p - 0.9) / 0.1) * Math.PI),
  };
}

/** transform-origin dílu v % výřezu LOGO.view */
export const origin = (pt: readonly [number, number]) => {
  const [x, y, w, h] = LOGO.view;
  return `${(((pt[0] - x) / w) * 100).toFixed(2)}% ${(((pt[1] - y) / h) * 100).toFixed(2)}%`;
};
