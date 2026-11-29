/**
 * Písma webu (patří webu, npm run starter:update na tento soubor nesahá). Vybírá je BRIEF.md.
 * Starter: testovací písmo playgroundu Archivo Variable (osy wght 100–900, wdth 62–125), self-host z Fontsource,
 * latin + latin-ext. Na webu vyměnit importy, FONTS, PRELOAD a FALLBACKS (postup v CLAUDE.md → Stack → písmo).
 * ?url = cesta s hashem i s BASE_PATH.
 */
import archivo from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url';
import archivoExt from '@fontsource-variable/archivo/files/archivo-latin-ext-wdth-normal.woff2?url';
import { LATIN, LATIN_EXT, type Face, type Fallback } from '../lib/fonts';

export const FONTS: Face[] = [
  { family: 'Archivo', weight: '100 900', stretch: '62% 125%', src: archivoExt, range: LATIN_EXT },
  { family: 'Archivo', weight: '100 900', stretch: '62% 125%', src: archivo, range: LATIN },
];
/** písmo hera (LCP) → <link rel="preload"> */
export const PRELOAD: string[] = [archivo];
// node tools/font-metrics.mjs @fontsource-variable/archivo (Capsize, fallback Arial)
export const FALLBACKS: Fallback[] = [
  {
    for: 'Archivo',
    family: 'Archivo Fallback',
    local: ['Arial', 'ArialMT', 'Liberation Sans', 'Arimo'],
    sizeAdjust: '102.2878%',
    ascentOverride: '85.8362%',
    descentOverride: '20.5303%',
    lineGapOverride: '0%',
  },
];
