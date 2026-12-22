# BRIEF – romp-solutions

> Šablona podle playbooku §6 (`scroll-research/PLAYBOOK.md`, doplnění `07-playbook-diff.md` §6). Vyplní Tony / klient,
> ne AI. Texty a fotky jsou skutečné, žádný zástupný obsah. Agent podle briefu upraví `tokens.css`, `src/config/fonts.ts`,
> `src/data/site.ts` a webovou část `CLAUDE.md` (mimo blok `starter`).
>
> **Stav 2026-11-29:** zadání od Tonyho z chatu; návrh agenta schválen s úpravami: animace loga varianta A, barvy
> přesně z loga, formulář zatím nefunkční, reference = projekty z CV webů obou majitelů.
> **Úpravy 2026-11-29 (2. kolo, Tony):** logo uprostřed hera a méně textu; animace = otočka P o 360° a červený tah
> jako tekutá kapka oběhne pod písmenem a ztuhne do nohy R; Chalupuj.cz zatím pryč; u projektů neuvádět, kdo co dělal,
> ani spolupráci s PekneWeby; projekty s odkazy a interaktivními náhledy; MADMONQ = karta Discord bota (zelený stav);
> tým s avatary a pohybem při scrollu; lepší formulář; výraznější typografie. Sekce „Ukázka“ zůstává, předělaná.
> Pak: místo kapky proudy (čáry jako voda) kolem P, které vytvoří znak; „Jak to probíhá“ kratší, jiný typ zobrazení.
> Pak: na začátek kapka, z ní proudy (bez průniku písmenem); kratší hero; „Proč pohyb“ → integrace a automatizace;
> čísla v Ukázce jen ověřená; „Na čem jsme pracovali“; odkaz na usladovnychrudim.cz; bez výčtu technologií;
> bez LinkedIn; nový kontakt; **redesign celého webu: geometrie z loga** (šikmé tvary, seříznuté rohy, pásky).
> Pak: konec loga bez pruhů (noha se vyplní od středu); výraznější CTA; Integrace jako sekce pryč – priorita weby →
> Shoptet → integrace (služba 03 s doklady), za herem rovnou služby; šikmé pásky s textem pryč.
> **Úpravy 2026-11-29 (4. kolo, Tony + feedback zvenku):** červená ve 3D přesně jako v logu; červená z loga létá
> v pozadí jako souvislá rozmazaná čára – „had“ zleva doprava a zpět u každé sekce až dolů (ne tekoucí vlna); vzdušnější hlavička bez
> rámečků; „Klidný režim“ → „Bez animací“; v heru bez tlačítka „Poptat web“ (nejdřív informace, CTA je v hlavičce).
> **Úpravy 2026-12-22 (10. kolo, Tony + feedback zvenku):** logo se četlo jako „Pomp“, díra v P vypadala namalovaná,
> kapka byla moc lesklá → logo v2: horní hrana nohy R kopíruje bříško P (mezera 3,24), díra v P se stěnami, matná
> kapka; v hlavičce celé jméno „ROMP Solutions“; pod 900 px v hlavičce logo + „ROMP“ a vypínač animací bez textu.

## 0. Zařazení
- **Byznys model:** 2 – studio / B2B
- **Vzor:** 2.3 Jeden motiv značky prorůstá stránkou (motiv = červený tah z loga); z 2.1 jedno CTA všude
- **Balíček / verze:** plna (vlajkový web; váha po scrollu na mobilu ≤ 6 MB, cíl ≤ 2,5 MB; zapsáno v `gate.config.json`)
- **Hlavní CTA a kam vede:** „Poptat web“ (EN „Get a quote“) → formulář poptávky v sekci Kontakt + e-mail + telefon;
  CTA trvale v hlavičce i na mobilu, v heru ne (4. kolo). Formulář zatím neodesílá (napojí se později, viz §6).

## 1. Cíl
Firemní web ROMP Solutions: scroll-driven prezentace, která je zároveň ukázkou produktu (web sám je reference).
Pro malé firmy a živnostníky v ČR a e-shopy na Shoptetu / Shopify. Úspěch = poptávky přes formulář / e-mail / telefon.

Služby:
1. Scroll weby na míru
2. Doplňky pro Shoptet a Shopify
3. IT / další služby

ROMP Solutions = dva majitelé: Antonín Pecka (apecka.com) a Šimon Hrdý (simonhrdy.com). Portfolio = projekty z obou
CV webů (bez uvedení, kdo co dělal), sekce „Tým“ s oběma majiteli a jejich fotkami z CV webů.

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
| hero | 3D logo uprostřed, nadpis po stranách, pod ním věta (bez CTA). Kapka, z ní proudy (jako voda) krouží proti otáčení P (360°), stáhnou se do středu nohy R a noha se vyplní od středu ke krajům, zacvakne | desktop sticky 1,5 obr.; mobil složení po načtení (2,8 s) | nový efekt `logo3d` (prototyp v `src/site-effects/`), LCP = text hera |
| služby | 3 karty služeb se skládají na sebe | sticky na kartách ~2 obr. | `data-stack` |
| ukázka | „Tenhle web je ukázka“: co se právě stalo, přepínač animací (klidný režim), čísla z brány jako přínos | běžný tok | – |
| projekty | 4 okna prohlížeče se screenshotem (hover / fokus = projetí celého webu, na dotyku se scrollem), karta Discord bota MADMONQ, 2 řádky | běžný tok | `data-reveal` (inset) + CSS posun screenshotu |
| tým | Antonín a Šimon: portrét v kruhu, jméno, role, dovednosti, odkazy | běžný tok | `data-speed` (sloupce jinou rychlostí), `data-reveal="circle"` |
| proces | časová osa: 4 kroky vedle sebe (mobil pod sebou), červená osa se narýsuje scrollem (Tony: sticky příběh byl moc dlouhý) | běžný tok | `data-rule` |
| kontakt | červený šikmý panel „Máte projekt? Napište nám.“ + formulář poptávky | běžný tok | bez efektu |
| patička | finální 2D logo, kontakty, jazyk | běžný tok | – |
| pozadí (celá stránka) | „had“: souvislá rozmazaná červená čára, u každé sekce u jednoho kraje, v přechodu esíčko na druhý, kreslí se se scrollem (hlava v ~62 % okna); začíná za herem | scroll celé stránky, bez sticky | prototyp `snake` (`src/site-effects/snake.ts`) |

Hlavní moment: složení 3D loga v heru · Součet pinů: 0 (max. 2) · Řízený scroll celkem: ~5,5 obrazovky (max. 10).

## 5. Assety
Logo `src/assets/logo/romp-doplnek.svg` (bílé P + červená noha R; od 10. kola horní hrana nohy kopíruje bříško P,
dřív rovnoběžník). Z něj: 3D díly (vytažení cest),
favicon, 2D logo v hlavičce a patičce, 2D vrstvy hera. Celostránkové screenshoty apecka.com, vaskouzelnik.cz
a pankravata.cz (pořídil agent 2026-11-29, oříznuté na 3600 px), náhled Sladovny ze simonhrdy.com (web usladovny.cz
už neběží), avatar bota MADMONQ ze screenshotu od Tonyho, portréty z apecka.com a simonhrdy.com (`src/assets/team/`).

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
