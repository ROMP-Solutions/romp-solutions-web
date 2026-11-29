/**
 * Geometrie loga ROMP (zdroj: romp-doplnek.svg, viewBox 0 0 120 120). Jediný zdroj pro 2D (Logo.astro,
 * LogoStage.astro, favicon) i 3D (scene.ts vytáhne stejné tvary). Bez importů: čte ho i worker.
 *
 *  P  bílé  #F4F3EF  dřík 30.84–48.12 × 25.44–94.56, oblouk r 20.52 kolem (58.92, 45.96), otvor r 6.48 kolem (55.68, 45.96)
 *  R  červený tah #FF3355 (noha R pod obloukem P): rovnoběžník (54.6, 72.96) (75.12, 72.96) (90.24, 94.56) (69.72, 94.56)
 */
export const LOGO = {
  /** výřez kolem loga (x, y, w, h) – stejný pro obě vrstvy 2D, aby seděly přes sebe */
  view: [24, 20, 72, 80] as const,
  p: 'M30.84 25.44H58.92A20.52 20.52 0 0 1 58.92 66.48H48.12V94.56H30.84ZM48.12 39.48V52.44H55.68A6.48 6.48 0 0 0 55.68 39.48Z',
  r: 'M54.6 72.96H75.12L90.24 94.56H69.72Z',
  colors: { p: '#F4F3EF', r: '#FF3355', bg: '#16171B' },
  /** střed loga (bbox 30.84–90.24 × 25.44–94.56) */
  center: [60.54, 60] as const,
  /** těžiště dílů pro otáčení (transform-origin 2D, pivot 3D) */
  pivot: { p: [55.14, 60] as const, r: [72.42, 83.76] as const },
  /** body pro 3D (souřadnice SVG, y dolů) */
  shape: {
    p: {
      stem: [[30.84, 25.44], [58.92, 25.44]] as const,
      bowl: { c: [58.92, 45.96] as const, r: 20.52 },
      foot: [[48.12, 66.48], [48.12, 94.56], [30.84, 94.56]] as const,
      hole: { from: [48.12, 39.48] as const, to: [55.68, 39.48] as const, c: [55.68, 45.96] as const, r: 6.48, end: [48.12, 52.44] as const },
    },
    r: [[54.6, 72.96], [75.12, 72.96], [90.24, 94.56], [69.72, 94.56]] as const,
  },
};

/** transform-origin dílu v % výřezu LOGO.view */
export const origin = (pt: readonly [number, number]) => {
  const [x, y, w, h] = LOGO.view;
  return `${(((pt[0] - x) / w) * 100).toFixed(2)}% ${(((pt[1] - y) / h) * 100).toFixed(2)}%`;
};
