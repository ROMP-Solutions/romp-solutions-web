# BRIEF – romp-solutions

> Šablona podle playbooku §6 (`scroll-research/PLAYBOOK.md`, doplnění `07-playbook-diff.md` §6). Vyplní Tony / klient,
> ne AI. Texty a fotky jsou skutečné, žádný zástupný obsah. Agent podle briefu upraví `tokens.css`, `src/config/fonts.ts`,
> `src/data/site.ts` a webovou část `CLAUDE.md` (mimo blok `starter`).
>
> **Stav 2026-11-29:** zadání od Tonyho z chatu; návrh agenta schválen s úpravami: animace loga varianta A, barvy
> přesně z loga, formulář zatím nefunkční, reference = projekty z CV webů obou majitelů.

## 0. Zařazení
- **Byznys model:** 2 – studio / B2B
- **Vzor:** 2.3 Jeden motiv značky prorůstá stránkou (motiv = červený tah z loga); z 2.1 jedno CTA všude
- **Balíček / verze:** plna (vlajkový web; váha po scrollu na mobilu ≤ 6 MB, cíl ≤ 2,5 MB; zapsáno v `gate.config.json`)
- **Hlavní CTA a kam vede:** „Poptat web“ (EN „Get a quote“) → formulář poptávky v sekci Kontakt + e-mail + telefon;
  CTA trvale v hlavičce i na mobilu. Formulář zatím neodesílá (napojí se později, viz §6).

## 1. Cíl
Firemní web ROMP Solutions: scroll-driven prezentace, která je zároveň ukázkou produktu (web sám je reference).
Pro malé firmy a živnostníky v ČR a e-shopy na Shoptetu / Shopify. Úspěch = poptávky přes formulář / e-mail / telefon.

Služby:
1. Scroll weby na míru
2. Doplňky pro Shoptet a Shopify
3. IT / další služby

ROMP Solutions = dva majitelé: Antonín Pecka (apecka.com) a Šimon Hrdý (simonhrdy.com). Portfolio = projekty z obou
CV webů (u projektů z PekneWeby s.r.o. uvedená spolupráce jako na CV), sekce „Kdo za tím je“ s oběma majiteli.

## 2. Obsah
Texty dodá Tony přes Claude Code (do `src/data/*.ts`). Do té doby jen pracovní texty označené `TODO text` – ne jako
finální obsah. Jazyky: CZ (výchozí, `/`) a EN (`/en/`), přepínač `LangSwitch`.

## 3. Art direction (schváleno)
- **Koncept:** z bílého P a červeného tahu vzniká R – stránka je skládání značky; červený tah se pak vrací jako
  jediný akcent (podtržení, dělicí linky, ukazatel postupu, aktivní krok).
- **Paleta (přesně z loga):** pozadí `#16171B`, bílá `#F4F3EF`, červená `#FF3355`; odvozené: hluboké pozadí `#0F1013`,
  plocha `#1E2025`, tlumený text `#A3A5AC`, linky bílá 14 %. Tlačítka červená s tmavým textem (5,0:1).
- **Písma (Fontsource, self-host, latin + latin-ext):** nadpisy Bricolage Grotesque Variable (wght, wdth),
  text Instrument Sans Variable.
- **Odvážnost na jednom místě:** 3D logo v heru. Zbytek klidný, typografický.
- **Reference:** mindmarket.com (jedno CTA všude, Astro + GSAP + Lenis, Perf 98), lamalama.com (jeden motiv nese
  celý web), terminal-industries.com (kroky s maskou z loga). Rozbory v `scroll-research/analyza/`.
- **Nechci:** krémové pozadí + terakota, all-caps štítky nad nadpisy, `→` za každým odkazem, stejné zakulacené
  karty se stínem, zástupné kontakty, šablonovou řadu čísel.

## 4. Storyboard (schváleno)
| Sekce | Co se děje | Rozsah scrollu | Efekt |
|---|---|---|---|
| hero | Nadpis + CTA, vpravo 3D logo: P se otočí do čela, tah přiletí a zacvakne jako noha R (varianta A) | desktop sticky 1,2 obr.; mobil složení po načtení | nový efekt `logo3d` (prototyp v `src/site-effects/`), LCP = text hera |
| manifest | 2–3 věty o přístupu, dobarvují se po slovech | běžný tok | `data-scrub-words` |
| služby | 3 karty služeb se skládají na sebe | sticky na kartách ~2 obr. | `data-stack` |
| ukázka | „Tenhle web je ukázka“: čísla z brány (Lighthouse, váha) | běžný tok | – |
| projekty | 2 projekty se screenshotem + řádky ostatních | běžný tok | `data-reveal` (inset), `data-speed-inner` |
| tým | Antonín a Šimon | běžný tok | – |
| proces | 4 kroky poptávka → návrh → stavba → spuštění, červený tah jako postup | sticky ~2,5 obr. | `data-stages` + `data-rule` |
| technologie | pás Shoptet, Shopify, Astro, GSAP… | běžný tok | `data-marquee` |
| kontakt | formulář poptávky, e-mail, telefon | běžný tok | bez efektu |
| patička | finální 2D logo, kontakty, jazyk | běžný tok | – |

Hlavní moment: složení 3D loga v heru · Součet pinů: 0 (max. 2) · Řízený scroll celkem: ~6 obrazovek (max. 10).

## 5. Assety
Logo `src/assets/logo/romp-doplnek.svg` (bílé P + červený tah naznačující R). Z něj: 3D díly (vytažení cest),
favicon, 2D logo v hlavičce a patičce, 2D vrstvy hera. Screenshoty apecka.com a chalupuj.cz (pořídil agent
2026-11-29, `src/assets/projects/`).

## 6. Technické
- Hosting: GitHub Pages, organizace https://github.com/ROMP-Solutions, doména později. Repozitář zatím nezaložený;
  návrh `romp-solutions.github.io` → `SITE_URL=https://romp-solutions.github.io`, `BASE_PATH=/`.
- Formulář: zatím bez odesílání (`data-form-stub` ukáže zprávu); napojení (Web3Forms / Formspree / vlastní) později.
- Kontakty (e-mail, telefon firmy): **chybí**, dodá Tony.
- Cíle: Lighthouse mobil s GPU Perf ≥ 90, A11y / BP / SEO ≥ 95, TBT ≤ 200 ms (3D), CLS ≤ 0,1, bez JS vše čitelné,
  reduced motion / klidný režim = hotové logo bez pohybu.
- **Výjimka z pravidel:** 3D logo není `data-core` (to je jeden deformovaný objekt jedné barvy; logo = 2 tělesa ve
  2 barvách). Prototyp `src/site-effects/logo3d.ts` nad three.js (už je v závislostech, jeden 3D runtime), stejná
  pravidla jako jádro: poster jako první, three.js až po LCP + idle, ve workeru na OffscreenCanvas, bez WebGL /
  reduced motion / Save-Data jen poster. Kandidát do starteru.
