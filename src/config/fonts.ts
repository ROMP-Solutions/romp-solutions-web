/**
 * Písma webu (patří webu, npm run starter:update na tento soubor nesahá). Vybírá je BRIEF.md:
 * nadpisy Bricolage Grotesque Variable (wght 200–800, wdth 75–100), text Instrument Sans Variable
 * (wght 400–700, wdth 75–100). Self-host z Fontsource, latin + latin-ext. ?url = cesta s hashem i s BASE_PATH.
 */
import bricolage from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wdth-normal.woff2?url';
import bricolageExt from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-ext-wdth-normal.woff2?url';
import instrument from '@fontsource-variable/instrument-sans/files/instrument-sans-latin-wdth-normal.woff2?url';
import instrumentExt from '@fontsource-variable/instrument-sans/files/instrument-sans-latin-ext-wdth-normal.woff2?url';
import { LATIN, LATIN_EXT, type Face, type Fallback } from '../lib/fonts';

export const FONTS: Face[] = [
  { family: 'Bricolage Grotesque', weight: '200 800', stretch: '75% 100%', src: bricolageExt, range: LATIN_EXT },
  { family: 'Bricolage Grotesque', weight: '200 800', stretch: '75% 100%', src: bricolage, range: LATIN },
  { family: 'Instrument Sans', weight: '400 700', stretch: '75% 100%', src: instrumentExt, range: LATIN_EXT },
  { family: 'Instrument Sans', weight: '400 700', stretch: '75% 100%', src: instrument, range: LATIN },
];
/** písmo hera (LCP = nadpis) → <link rel="preload">; latin-ext se stáhne jen pro znaky s diakritikou */
export const PRELOAD: string[] = [bricolage];
// npm run fonts:metrics -- <soubor woff2> (Capsize, fallback Arial)
const LOCAL = ['Arial', 'ArialMT', 'Liberation Sans', 'Arimo'];
export const FALLBACKS: Fallback[] = [
  {
    for: 'Bricolage Grotesque',
    family: 'Bricolage Grotesque Fallback',
    local: LOCAL,
    sizeAdjust: '111.0361%',
    ascentOverride: '83.7565%',
    descentOverride: '24.3164%',
    lineGapOverride: '0%',
  },
  {
    for: 'Instrument Sans',
    family: 'Instrument Sans Fallback',
    local: LOCAL,
    sizeAdjust: '102.7365%',
    ascentOverride: '94.4163%',
    descentOverride: '24.3341%',
    lineGapOverride: '0%',
  },
];
