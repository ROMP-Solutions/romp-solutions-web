# BRIEF – romp-solutions

> Šablona podle playbooku §6 (`scroll-research/PLAYBOOK.md`, doplnění `07-playbook-diff.md` §6). Vyplní Tony / klient,
> ne AI. Texty a fotky jsou skutečné, žádný zástupný obsah. Agent podle briefu upraví `tokens.css`, `src/config/fonts.ts`,
> `src/data/site.ts` a webovou část `CLAUDE.md` (mimo blok `starter`).

## 0. Zařazení
- **Byznys model:** 2 – studio / B2B
- **Vzor:** 2.3 Jeden motiv značky prorůstá stránkou
- **Balíček / verze:** plna (efektivní = váha po scrollu na mobilu ≤ 2 MB, plná ≤ 6 MB; zapsáno v `gate.config.json`)
- **Hlavní CTA a kam vede:** <!-- např. „Rezervovat stůl“ → rezervační systém / telefon / formulář; CTA je trvale v mobilní hlavičce -->

## 1. Cíl
Co to je, pro koho, hlavní CTA, jak poznám úspěch.

## 2. Obsah
Kde jsou texty (píše je klient / Tony, ne AI), jazyk(y).

## 3. Art direction
Koncept (1 věta), paleta 4–6 hex, písma (self-host, Fontsource; osa `wdth` jen když ji písmo má), motivy,
3–5 referencí (screenshoty + co se na nich líbí), co nechci.

## 4. Storyboard
| Sekce | Co se děje | Rozsah scrollu | Efekt (slovník: trigger → rozsah → z → do → easing → mobil → fallback) |
|---|---|---|---|
| hero | | | LCP = text hera |

Hlavní moment: … · Součet pinů: 0 (max. 2) · Řízený scroll celkem: … obrazovek (max. 10 na desktopu).

## 5. Assety
Fotky, AI obrázky, videa (sekvence snímků: mobil ≤ 4 MB, desktop ≤ 12 MB).

## 6. Technické
Hosting (GitHub Pages: vlastní doména → `BASE_PATH=/`, projektová stránka → `/<repo>/`), mobil, reduced motion,
cíle Lighthouse (mobil s GPU: Perf ≥ 90, A11y / BP / SEO ≥ 95, TBT ≤ 150 ms, s 3D ≤ 200 ms).
Výjimky z pravidel (např. 3D objekt jako dominanta hera s podmínkou LCP ≤ 2,5 s) jen tady, výslovně.
