# HANDOFF – romp-solutions

Web vznikl ze starteru (`.starter-version`). Časy úkolů jsou z commitů; **Tonyho čas doplňuje Tony.**

## Čas po úkolech
| Úkol | Commit | Začátek | Konec | Čas mezi commity | Tonyho čas |
|---|---|---|---|---|---|
| baseline (npm run new) | baseline | 2026-11-29 11:58 | 12:04 | – | __ h |
| 1. web: tokeny, písma, obsah CZ/EN, všechny sekce, 3D logo | 6d759e8 | 12:04 | 13:12 | ~68 min (agent; 3× plná brána à 13 min) | __ h |
| 2. přepracování podle Tonyho: hero, logo (kapka → proudy), obsah, projekty, tým, postup, redesign „geometrie z loga“, výkon | (tento) | 13:12 | 16:50 | ~3,5 h (agent; 8× plná brána à 14 min, ladění TBT) | __ h |

## Hotovo
- **Tokeny** (`tokens.css`): barvy přesně z loga `#16171B` / `#F4F3EF` / `#FF3355` + odvozené; kontrasty v komentáři.
- **Písma** (`src/config/fonts.ts`): Bricolage Grotesque Variable (nadpisy), Instrument Sans Variable (text), záložní metriky Capsize.
- **Obsah** (`src/data/site.ts`, `content.cs` / `content.en`): PRACOVNÍ texty z CV webů obou majitelů, označené `TODO text`.
  Kontakty firmy chybí (pole prázdná → na stránce se nezobrazí). U projektů se neuvádí, kdo co dělal, ani PekneWeby.
  Jen doložitelná tvrzení: Integrace = projekty z portfolia a CV, čísla v Ukázce = poslední brána (zdroj v komentáři).
  Bez výčtu technologií (nástroj se volí podle projektu) a bez LinkedIn odkazů.
- **Stránky** `/` a `/en/` z `src/components/Home.astro`; hlavička: logo vlevo (desktop), navigace, EN/CZ, CTA, klidný režim.
- **Sekce (pořadí):** hero (3D logo uprostřed, nadpis po stranách) → 01 Integrace (`data-scrub-words` + 4 doklady
  z projektů) → 02 Služby (`data-stack`) → šikmé pásky „co dodáváme“ (2× `data-marquee`) → 03 Ukázka (co se stalo,
  přepínač animací = klidný režim, ověřená čísla) → 04 Reference „Na čem jsme pracovali“ (4 okna prohlížeče
  s celostránkovým screenshotem: hover / fokus projede web, na dotyku jede se scrollem; karta Discord bota MADMONQ;
  řádky Blendscan, MCDM) → 05 Tým (PNG portréty, `data-reveal="circle"`, paralaxa sloupců v CSS) → 06 Postup (časová
  osa 4 kroků, osa se kreslí CSS scroll-driven) → 07 Kontakt (červený šikmý panel + formulář s dlaždicemi a čipy,
  neodesílá) → patička.
- **Redesign „geometrie z loga“** (`site.css`, hlavička souboru): tvar tahu `--tah`, odznaky čísel sekcí, zkosená
  tlačítka a čipy (`::before` se skewX), seříznuté rohy karet / oken / formuláře, šikmé pozadí Ukázky, šikmé pásky,
  panel kontaktu.
- **3D logo** `src/site-effects/logo3d/` (index.ts = hlavní vlákno a 2D vrstvy, worker.ts, scene.ts = three.js, logo.ts =
  geometrie + dráha `motionAt()`): na začátku červená kapka, z ní při scrollu vytečou proudy (trubičky, jedna geometrie),
  krouží proti otáčení P (P se otočí o 360°) širším vírem bez průniku písmenem, oběhnou před P, srovnají se do pruhů
  nohy R a noha se naplní zdola (měřítko y). Desktop sticky 110svh, mobil složení 2,1 s po načtení. Jen
  `MeshStandardMaterial` bez vlastních shaderů a ořezu (překlad shaderů v GPU blokoval hlavní vlákno → TBT až 390 ms).
  Rozměr plátna z `ResizeObserver` (ne `getBoundingClientRect` v každém snímku), 2D vrstvy se během 3D nepřepočítávají.
- **Výkon:** `content-visibility: auto` (`.cv`) na sekcích ukázka, projekty, tým, postup, kontakt, patička (zástupné
  výšky v `site.css`); Home.astro je po načtení odebírá po jedné při nečinnosti (při interakci hned) → první vykreslení
  a první layout vynucený ScrollTriggerem jsou levnější, délka stránky stálá. Pod `.cv` sekcemi není žádný ScrollTrigger.
- Favicon z loga, originál loga `src/assets/logo/romp-doplnek.svg`, screenshoty projektů `src/assets/projects/`
  (apecka, vaskouzelnik, pankravata, usladovnychrudim: celostránkové, pořízené 2026-11-29; avatar bota ze screenshotu
  od Tonyho).

### Portréty týmu (2026-11-29)
`src/assets/team/antonin.png`, `simon.png` (960×960, průhledné): Real-ESRGAN x4 + GFPGAN 1.4 (podíl 0,7 / 0,6,
barvy dorovnané na originál), výřez rembg `isnet-general-use`, sjednocená expozice a vyvážení pleti (Lab), jemné
horní kontrasvětlo na tmavé mikině, Šimonovi dokreslená ramena mikiny (fotka končila u límce). Světlo za hlavou,
stín i doznění do stran a dolů jsou v alfa kanálu → portrét splyne s čímkoli pod ním. V portrétech žádná červená;
jediný akcent je měkká záře `.team::before` přes celou šířku okna. `.avatar` 19rem bez kruhu a pozadí,
`<Picture>` 320/640 (AVIF 640 ≈ 9 KB). Originály + skripty (`enhance.py`, `cut2.py`, `compose2.py`) v
`src-originals/team/`; modely z oficiálních release (xinntao/Real-ESRGAN v0.1.0, TencentARC/GFPGAN v1.3.0).
`npm run check` 0 chyb; `gate:quick`: `/` 99 · 100 · 100 · 100, LCP 754 ms, TBT 117 ms; `/en/` 99 · 100 · 100 · 100,
TBT 111 ms. (Plná brána úkolu 2 už portréty obsahuje, viz Měření.)

### Kandidát do starteru: logo3d
Složení loga ze dvou SVG dílů (různé barvy) podle scrollu, s proudy (trubičky přepočítávané ve workeru) a plněním dílu.
Nešlo složit z existujících efektů: `data-core` je jeden deformovaný objekt jedné barvy na společné mřížce. Převzato
z jádra: worker + OffscreenCanvas, test WebGL před stažením three.js, start po LCP + idle, kreslení jen při změně.
Průběh z polohy hera (ne vlastním ScrollTriggerem: měnil pořadí triggerů, padaly probe `registry` / `fonts`).
Poučení pro starter: ve 3D scéně jeden typ materiálu (každý další program = překlad shaderů v GPU procesu, v Lighthouse
blokuje i hlavní vlákno stránky). Pro starter: obecné `data-logo3d` s cestami v datech, probe (překryv 3D a 2D na konci,
start po LCP, poster bez WebGL, čas překladu shaderů).

### Kandidát do starteru: content-visibility do nečinnosti
Sekce bez ScrollTriggeru dostanou `.cv` (content-visibility auto + zástupná výška), po načtení se odebírá po jedné při
nečinnosti. Na tomto webu TBT medián ~190 → ~110 ms. Podmínka: pod `.cv` sekcí žádný ScrollTrigger (pozice ze
zástupné výšky; probe calm / header jinak hlásí změnu délky stránky). Pro starter: třída v knihovně + kontrola podmínky.

## Měření
Výstup `npm run gate` (`screens/localhost/gate.md`): Lighthouse mobil s GPU (medián 3), TBT vs. rozpočet, LCP prvek,
chyby konzole, CLS při scrollu, bez JS, váha po scrollu na mobilu, rozpočet scrollu, preloader.

| Úkol | Perf · A11y · BP · SEO | TBT / rozpočet | LCP | Váha mobil | Rozpočet scrollu | Brána |
|---|---|---|---|---|---|---|
| 1. web `/` | 100 · 100 · 100 · 100 | 91 / 150 ms | 753 ms `p.hero-lead` | 455 KB / 6 MB | piny 0/2, řízený 8,4/10 obr., délka 13,6 obr. | PROŠLO |
| 1. web `/en/` | 99 · 100 · 100 · 100 | 75 / 150 ms | 1545 ms `p.hero-lead` | 454 KB / 6 MB | piny 0/2, řízený 8,3/10 obr., délka 13,7 obr. | PROŠLO |
| 2. `/` | 99 · 100 · 100 · 100 | 117 / 150 ms | 754 ms `h1 span.ht` | 826 KB / 6 MB | piny 0/2, řízený 6,2/10 obr., délka 14,3 obr. | PROŠLO |
| 2. `/en/` | 99 · 100 · 100 · 100 | 101 / 150 ms | 754 ms `h1 span.ht` | 826 KB / 6 MB | piny 0/2, řízený 6,1/10 obr., délka 14,5 obr. | PROŠLO |

Úkol 2: CLS při scrollu 0 všude, 0 chyb konzole, bez JS 0 skrytých. Probe registry, cls, header, calm, fonts OK;
invariants OK, **20 varování** pokrytí (30–50 %). Doba `npm run gate` 14 min. GPU: ano.
**TBT na tomto stroji hodně kolísá** (stejný build 20–330 ms mezi běhy Lighthouse; dlouhé úlohy bez skriptu kolem
prvního vykreslení). Před nasazením změřit znovu, u nových sekcí hlídat rezervu.

## Zbývá
- **Texty** od Tonyho (všechny `TODO text` v `src/data/site.ts`), **kontakty** (e-mail, telefon).
- **Formulář:** napojení (Web3Forms / Formspree / vlastní backend), pak změnit zprávu `notConnected`.
- **Repozitář:** založit `ROMP-Solutions/romp-solutions.github.io` (GitHub CLI na stroji chybí), pak `origin`, push
  (jen po potvrzení), Pages → GitHub Actions, proměnné `SITE_URL=https://romp-solutions.github.io`, `BASE_PATH=/`.
- Čísla v Ukázce aktualizovat po každém měření (ručně z brány, horší z obou stránek; zvážit generování z `gate.json`).
- Zástupné výšky `.cv` sekcí v `site.css` přeměřit při velké změně obsahu.
- 3D logo na skutečném iPhonu / Safari neověřené (Playwright WebKit nemá OffscreenCanvas → 2D skládání).
- `src-originals/` (originály portrétů, skripty, modely) není v gitu – rozhodnout, kam patří.
