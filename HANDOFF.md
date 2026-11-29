# HANDOFF – romp-solutions

Web vznikl ze starteru (`.starter-version`). Časy úkolů jsou z commitů; **Tonyho čas doplňuje Tony.**

## Čas po úkolech
| Úkol | Commit | Začátek | Konec | Čas mezi commity | Tonyho čas |
|---|---|---|---|---|---|
| baseline (npm run new) | baseline | 2026-11-29 11:58 | 12:04 | – | __ h |
| 1. web: tokeny, písma, obsah CZ/EN, všechny sekce, 3D logo | (tento) | 12:04 | 13:12 | ~68 min (agent; 3× plná brána à 13 min) | __ h |

## Hotovo
- **Tokeny** (`tokens.css`): barvy přesně z loga `#16171B` / `#F4F3EF` / `#FF3355` + odvozené; kontrasty v komentáři.
- **Písma** (`src/config/fonts.ts`): Bricolage Grotesque Variable (nadpisy), Instrument Sans Variable (text), záložní metriky Capsize.
- **Obsah** (`src/data/site.ts`, `content.cs` / `content.en`): PRACOVNÍ texty z CV webů obou majitelů, označené `TODO text`.
  Kontakty firmy chybí (pole prázdná → na stránce se nezobrazí).
- **Stránky** `/` a `/en/` z `src/components/Home.astro`; hlavička: logo vlevo (desktop), navigace, EN/CZ, CTA, klidný režim.
- **Sekce:** hero s 3D logem → manifest (`data-scrub-words`, `data-rule`) → služby (`data-stack`, 3 karty) → ukázka
  (čísla z brány) → projekty (2 screenshoty `data-reveal` + `data-speed-inner`, 6 řádků) → tým → postup
  (`data-stages`, 4 kroky + seznam kroků) → technologie (2× `data-marquee`) → kontakt (formulář bez odesílání) → patička.
- **3D logo** `src/site-effects/logo3d/` (index.ts = hlavní vlákno a 2D vrstvy, worker.ts, scene.ts = three.js, logo.ts = geometrie):
  desktop sticky 120svh, P se otočí do čela a tah zacvakne jako noha R; mobil složení 1,8 s po načtení; reduced / klidný
  režim / bez JS = hotové 2D logo; bez WebGL = 2D vrstvy se skládají stejně. Přední stěny v hotovém logu bez odlesků
  = přesné barvy značky.
- Favicon z loga, originál loga `src/assets/logo/romp-doplnek.svg`, screenshoty projektů `src/assets/projects/`.

### Kandidát do starteru: logo3d
Složení loga ze dvou vytažených SVG dílů (různé barvy) podle scrollu. Nešlo složit z existujících efektů: `data-core`
je jeden deformovaný objekt jedné barvy na společné mřížce (morph), ne dva tvary z SVG cest. Převzato z jádra: worker
+ OffscreenCanvas, test WebGL před stažením three.js, start po LCP + idle, kreslení jen při změně. Průběh se počítá
z polohy hera (ne vlastním ScrollTriggerem): vlastní trigger vytvořený z jiného modulu měnil pořadí triggerů
a probe `registry` / `fonts` padaly. Čísla: viz měření níže (TBT 91 / 75 ms, CLS 0). Pro starter by bylo potřeba:
obecné `data-logo3d` s cestami v datech, probe (překryv 3D a 2D na konci, start po LCP, poster bez WebGL).

## Měření
Výstup `npm run gate` (`screens/localhost/gate.md`): Lighthouse mobil s GPU (medián 3), TBT vs. rozpočet, LCP prvek,
chyby konzole, CLS při scrollu, bez JS, váha po scrollu na mobilu, rozpočet scrollu, preloader.

| Úkol | Perf · A11y · BP · SEO | TBT / rozpočet | LCP | Váha mobil | Rozpočet scrollu | Brána |
|---|---|---|---|---|---|---|
| 1. web `/` | 100 · 100 · 100 · 100 | 91 / 150 ms | 753 ms `p.hero-lead` | 455 KB / 6 MB | piny 0/2, řízený 8,4/10 obr., délka 13,6 obr. | PROŠLO |
| 1. web `/en/` | 99 · 100 · 100 · 100 | 75 / 150 ms | 1545 ms `p.hero-lead` | 454 KB / 6 MB | piny 0/2, řízený 8,3/10 obr., délka 13,7 obr. | PROŠLO |

CLS při scrollu 0 všude, 0 chyb konzole, bez JS 0 skrytých. Probe: registry, cls, header, calm, fonts OK; invariants OK,
pokrytí okna min. 30,6 %, **52 varování** (30–50 %, hlavně přechody kolem stohu služeb a postupu). Doba `npm run gate`
13 min. GPU: ano (Lighthouse s GPU). 3D logo ve snímcích brány naběhlo (logo3d-live), chyby workeru žádné.

## Zbývá
- **Texty** od Tonyho (všechny `TODO text` v `src/data/site.ts`), **kontakty** (e-mail, telefon).
- **Formulář:** napojení (Web3Forms / Formspree / vlastní backend), pak změnit zprávu `notConnected`.
- **Repozitář:** založit `ROMP-Solutions/romp-solutions.github.io` (GitHub CLI na stroji chybí), pak `origin`, push
  (jen po potvrzení), Pages → GitHub Actions, proměnné `SITE_URL=https://romp-solutions.github.io`, `BASE_PATH=/`.
- Pokrytí okna: 52 varování snížit obsahem (víc textu u přechodů), ne pozadím.
- Čísla v sekci „Ukázka“ aktualizovat po každém měření (teď ručně z brány; zvážit generování z `gate.json` při buildu).
- 3D logo na skutečném iPhonu / Safari neověřené (Playwright WebKit nemá OffscreenCanvas → 2D skládání).
- LCP `/en/` 1545 ms v jednom běhu (CZ 753 ms) – při dalším měření sledovat.
