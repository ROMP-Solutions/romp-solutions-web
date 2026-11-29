# HANDOFF – romp-solutions

Web vznikl ze starteru (`.starter-version`). Časy úkolů jsou z commitů; **Tonyho čas doplňuje Tony.**

## Čas po úkolech
| Úkol | Commit | Začátek | Konec | Čas mezi commity | Tonyho čas |
|---|---|---|---|---|---|
| baseline (npm run new) | baseline | 2026-11-29 11:58 | 12:04 | – | __ h |
| 1. web: tokeny, písma, obsah CZ/EN, všechny sekce, 3D logo | 6d759e8 | 12:04 | 13:12 | ~68 min (agent; 3× plná brána à 13 min) | __ h |
| 2. přepracování podle Tonyho: hero, logo (kapka → proudy), obsah, projekty, tým, postup, redesign „geometrie z loga“, výkon | 37884c4 | 13:12 | 16:50 | ~3,5 h (agent; 8× plná brána à 14 min, ladění TBT) | __ h |
| 3. konec loga od středu, výrazné CTA, služby hned za herem (integrace do služby 03), bez pásek, nový nadpis hera, nápis „omp Solutions“ za logem, hlavička, karta bota, dobarvení nohy kruhem, nápověda ke scrollu | 19273b8 | 16:50 | 19:05 | ~55 min (agent; 1× plná brána) | __ h |
| 4. přesná červená ve 3D, záře v pozadí (bgglow), vzdušnější hlavička, „Bez animací“, hero bez CTA | 3362be2 | 21:10 | 21:55 | ~45 min (agent; 1× plná brána) | __ h |
| 5. texty pro zákazníky, ne pro vývojáře (štítky přínosu místo technologií, tým bez GitHubu, bez MCDM) | 42dbe63 | 21:55 | 22:30 | ~35 min (agent; 1× plná brána) | __ h |
| 6. „had“ v pozadí (oblá trasa až přes patičku, tlumený), plynulý přechod pozadí Ukázky, přepnutí „Bez animací“ bez skoku, karta Blendscan s telefonem, bez linek mezi sekcemi a bez odkazů v Týmu | 6ba59da | 22:35 | 23:45 | ~2 h (agent; 2× plná brána – 1. NEPROŠLA na TBT hada, 6× zastavená kvůli dalším úpravám) | __ h |
| 7. projekty v opačném pořadí (Blendscan, MADMONQ, weby od Sladovny po apecka.com) | 9f09035 | 23:05 | 23:40 | ~35 min (agent; 2× plná brána – 1. NEPROŠLA na pokrytí okna /en/ desktop 28,7 %) | __ h |
| 8. weby (Sladovna, Pan Kravata, Kellman), pak MADMONQ a Blendscan na konci; apecka.com vyřazena | (tento) | 23:42 | 00:15 | ~35 min (agent; 1× plná brána, 1× zastavená kvůli další úpravě) | __ h |

## Hotovo
### 8. kolo: pořadí projektů a bez apecka.com (2026-11-30, Tony)
Weby v obráceném pořadí (U Sladovny, Pan Kravata, Kellman), za nimi karta bota MADMONQ a poslední karta aplikace
Blendscan (rozložení karet zase pod mřížkou webů jako v 6. kole, text karty aplikace zase na střed).
**apecka.com vyřazena** (Tony: vlastní CV není dobrá reference); screenshot `src/assets/projects/apecka.jpg` zůstal
v repu nepoužitý pro případný návrat. Na webu teď na apecka.com nevede žádný odkaz. Mřížka má 3 weby → Kellman sám
v druhé řadě vlevo. Zástupná výška `.projects.cv` přeměřena: desktop 2569–2684 px → 2630 px, mobil 2826–2893 px → 2850 px.

### 7. kolo: projekty v opačném pořadí (2026-11-30, Tony; v 8. kole přepsáno)
Pořadí v `site.ts` (CZ i EN) obrácené a v `Home.astro` nahoře karta aplikace (Blendscan), pak bot (MADMONQ),
pak mřížka webů (U Sladovny, Pan Kravata, Kellman, apecka.com). Mezery v `site.css` prohozené podle nového pořadí.
Karta aplikace má text zarovnaný nahoru (`align-items: start`): s centrovaným textem byla na `/en/` desktop v 6,0 obr.
vidět jen plná plocha karty → pokrytí okna 28,7 % (chyba); teď 34,9 %.

- **Tokeny** (`tokens.css`): barvy přesně z loga `#16171B` / `#F4F3EF` / `#FF3355` + odvozené; kontrasty v komentáři.
- **Písma** (`src/config/fonts.ts`): Bricolage Grotesque Variable (nadpisy), Instrument Sans Variable (text), záložní metriky Capsize.
- **Obsah** (`src/data/site.ts`, `content.cs` / `content.en`): PRACOVNÍ texty z CV webů obou majitelů, označené `TODO text`.
  Kontakty firmy chybí (pole prázdná → na stránce se nezobrazí). U projektů se neuvádí, kdo co dělal, ani PekneWeby.
  Jen doložitelná tvrzení: Integrace = projekty z portfolia a CV, čísla v Ukázce = poslední brána (zdroj v komentáři).
  Bez výčtu technologií (nástroj se volí podle projektu) a bez LinkedIn odkazů.
- **Stránky** `/` a `/en/` z `src/components/Home.astro`; hlavička: logo vlevo (desktop), navigace, EN/CZ, CTA, klidný režim.
- **Sekce (pořadí):** hero (3D logo uprostřed, nadpis po stranách, bílé CTA) → 01 Služby (`data-stack`: weby,
  Shoptet / Shopify, integrace a automatizace s doklady z projektů) → 02 Ukázka (co se stalo, přepínač animací =
  klidný režim, ověřená čísla) → 03 Reference „Na čem jsme pracovali“ (4 okna prohlížeče s celostránkovým screenshotem:
  hover / fokus projede web, na dotyku jede se scrollem; karta Discord bota MADMONQ; řádky Blendscan, MCDM) → 04 Tým
  (PNG portréty, `data-reveal="circle"`, paralaxa sloupců v CSS) → 05 Postup (časová osa 4 kroků, osa se kreslí CSS
  scroll-driven) → 06 Kontakt (červený šikmý panel + formulář s dlaždicemi a čipy, neodesílá) → patička.
  Priorita obsahu (Tony): weby → doplňky → integrace. Hlavní CTA = bílé zkosené tlačítko s červeným tahem.
  Hero: „Weby, e-shopy a integrace na míru.“ (ne jen scroll weby, bez „malých firem“). Hlavička desktop: logo R +
  nápis „omp Solutions“ (Bricolage, „omp“ 800 ve výšce písmene loga, „Solutions“ 300; `.site-wordmark`, aria-hidden).
  Hlavička = pás přes celou šířku, obsah zarovnaný na šířku `.wrap` (i na širokých monitorech), pozadí s rozmazáním až po
  odscrollování (`html.scrolled`). Nadpis hera po řádcích (`|` v datech = konec řádku na desktopu, max. 4,75rem).
  Nápověda ke scrollu (`[data-hint]` v heru, vpravo dole): po 2,5 s bez scrollu na začátku / v heru, při scrollu zmizí.
- **Redesign „geometrie z loga“** (`site.css`, hlavička souboru): tvar tahu `--tah`, odznaky čísel sekcí, zkosená
  tlačítka a čipy (`::before` se skewX), seříznuté rohy karet / oken / formuláře, šikmé pozadí Ukázky, panel kontaktu.
- **3D logo** `src/site-effects/logo3d/` (index.ts = hlavní vlákno a 2D vrstvy, worker.ts, scene.ts = three.js, logo.ts =
  geometrie + dráha `motionAt()`): na začátku červená kapka, z ní při scrollu vytečou proudy (trubičky, jedna geometrie),
  krouží proti otáčení P (P se otočí o 360°) širším vírem bez průniku písmenem, oběhnou před P a stáhnou se do středu
  nohy R; z jejího středu se kruhově rozlije červená do tvaru nohy (plocha kruh ∩ rovnoběžník počítaná ve workeru,
  stejný materiál jako hotové čelo), před tím z nohy není vidět nic; po dobarvení ji nahradí plná 3D noha. Desktop sticky 110svh, mobil složení 2,1 s po načtení. Jen
  `MeshStandardMaterial` bez vlastních shaderů a ořezu (překlad shaderů v GPU blokoval hlavní vlákno → TBT až 390 ms).
  Rozměr plátna z `ResizeObserver` (ne `getBoundingClientRect` v každém snímku), 2D vrstvy se během 3D nepřepočítávají.
- **Výkon:** `content-visibility: auto` (`.cv`) na sekcích ukázka, projekty, tým, postup, kontakt, patička (zástupné
  výšky v `site.css`); Home.astro je po načtení odebírá po jedné při nečinnosti (při interakci hned) → první vykreslení
  a první layout vynucený ScrollTriggerem jsou levnější, délka stránky stálá. Pod `.cv` sekcemi není žádný ScrollTrigger.
- Favicon z loga, originál loga `src/assets/logo/romp-doplnek.svg`, screenshoty projektů `src/assets/projects/`
  (apecka, vaskouzelnik, pankravata, usladovnychrudim: celostránkové, pořízené 2026-11-29; avatar bota ze screenshotu
  od Tonyho).

### 4. kolo (2026-11-29, Tony + feedback zvenku)
- **Červená ve 3D = přesně #FF3355** (`scene.ts`, `RED`): příčina růžové byl bílý spekulární odlesk dielektrika
  (F0 0,04) + odlesky prostředí + záblesk emisivity 1,3 při dosednutí → kanál R přetekl, G / B rostly. Červené díly
  jsou teď `metalness: 1` (odlesk v barvě dílu), čelo nohy černý kov + emisivní barva. Změřeno na snímku s GPU:
  čelo před #FF5B70, teď #FF3355 (stejné jako text „na míru.“). Stále jeden typ materiálu (žádný nový shader).
- **Záře v pozadí** (v 6. kole nahrazena „hadem“, viz níže).
- **Hlavička:** jazyk a přepínač animací bez rámečků, větší rozestupy, dělicí čára za navigací; přepínač = vypínač
  s textem „Bez animací“ / „Reduce motion“ (dřív „Klidný režim“ – nebylo jasné, co znamená).
- **Hero bez tlačítka „Poptat web“** (feedback: nejdřív informace; CTA je v hlavičce a v kontaktu).

### 5. kolo: texty pro zákazníky (2026-11-29)
Feedback „působí to pro vývojáře“ uznaný (BRIEF: malé firmy, živnostníci, e-shopy). V `site.ts` (CZ i EN): štítky
projektů = co web umí (pole `stack` → `tags`), ne technologie; tým: role a dovednosti jako s čím pomůže, bez GitHubu;
MCDM (studentská platforma na GitHubu) vyřazen; služby, Ukázka a Postup bez „API“, „backend“, „hlavní vlákno“,
„storyboard“, „scroll web“ (→ „web na míru“, „animace při posouvání“). Čísla v Ukázce: výkon 100/100 (brána 21:16).
Pořád pracovní texty (`TODO text`) – finální dodá Tony.

### 6. kolo: „had“ v pozadí (2026-11-29, Tony)
Tony chtěl místo dvou září jednu souvislou čáru, která jede jako had zleva doprava a zpět až dolů.
`src/site-effects/snake.ts` + `[data-snake]` v `Home.astro` (první prvek `<main>`) + `.snake` v `site.css`.
Trasa = Catmull-Rom přes body u střídajících se krajů s pevnými pseudonáhodnými odchylkami (oblá, ne dokonale
pravidelná), vede přes patičku (patička z-index 2 nad ním) a za ní odjede za okraj. Tlumená (průhlednost tahů
0,025 / 0,04 / 0,075). Had leží nad pozadím sekcí (pás Ukázky z-index −2), aby ho hrana pásu neusekla.
- **Pás Ukázky bez hrany:** `.slant::before` přesahuje sekci o `--blend` a maska ho plynule rozpustí (dřív šikmý
  ořez s tvrdou hranou mezi `--bg` a `--bg-deep`).
- **Blendscan = karta mobilní aplikace** (`kind: 'app'`, Tony vybral variantu „telefon přes celou šířku“): zrcadlově
  ke kartě bota, text vlevo, stylizovaný telefon vpravo (CSS + SVG: hledáček, drátěná kostka, skenovací linka, při
  najetí náklon a projetí linky; žádné vymyšlené UI). Řádky (`kind: 'row'`) zrušené. Zástupné výšky `.cv` přeměřené.
- **Bez dělicích linek mezi sekcemi** (Tým, Postup); linky zůstaly jen uvnitř obsahu (seznamy v kartách, Ukázka).
- **Tým bez odkazů na osobní weby** (Tony); apecka.com zůstává jen jako reference v projektech.
- **„Bez animací“ bez skoku** (`src/site-effects/calm-anchor.ts`): knihovna po přepnutí vracela na začátek
  nejbližší sekce → skok až 863 px (desktop) / 138–452 px (mobil). Teď se drží přesný prvek (kliknuté tlačítko
  v Ukázce, nebo text u horní třetiny okna) v každém snímku, dokud se layout neusadí; změřeno 0–1 px na 6 polohách
  desktop i mobil, oběma směry. Kotva nikdy uvnitř sticky / paralaxy (hero, karty služeb, tým, okna) – text sticky
  karty na scroll nereaguje a korekce stránku odvezla; pojistka ukončí držení, když prvek na posun nereaguje.
  Lenis (desktop s animacemi) po znovuvytvoření dojížděl ke starému cíli a korekce přebíjel → před korekcí
  syntetický pointerdown prostředním tlačítkem (Lenis na něj volá `reset()`; instance knihovny není zvenku dostupná).

### Kandidát do starteru: přesná kotva klidného režimu
`motion/index.ts` kotví jen sekci (`nearestSection`). Pro starter: kotvit prvek u horní třetiny okna mimo sticky /
paralaxu (nebo kliknuté tlačítko), držet ho po snímcích až do `settled`, Lenis resetovat přes instanci (`lenis.reset()`
nebo `scrollTo(…, { immediate: true })`) místo syntetické události; probe: skok obsahu po přepnutí ≤ 2 px.

**Výkon hada:** rozmazaná vrstva přes celou stránku v plném rozlišení = dlouhá úloha 180–620 ms kolem prvního
vykreslení (brána: `/` TBT 706 ms, Perf 83 – NEPROŠLO; bez hada 6–95 ms). Oprava: SVG ve čtvrtinovém rozlišení
(`LOWRES` v `snake.ts`) zvětšené `scale(4)`, blur 22 px / 4; init až po `load` v nečinnosti. Lighthouse `/`: TBT 16 / 23 /
293 ms (výkyv stroje), brána PROŠLA (68 ms). **Pravidlo pro starter: velká rozmazaná vrstva = nízké rozlišení + zvětšení.**

### Kandidát do starteru: snake
Souvislá rozmazaná čára přes celou stránku řízená sekcemi: JS jen při změně velikosti (ResizeObserver na `<main>`)
skládá SVG cestu (u každé sekce `main > section` u jednoho kraje s mírným obloukem do středu, mezi sekcemi
kubické esíčko na druhý kraj). Kreslení se scrollem bez JS za běhu: zakrývací plocha v barvě pozadí s měkkým
horním okrajem (hlava) jede `transform` v CSS animaci s `animation-timeline: scroll(root)` (rozsah z proměnných
`--snake-from` / `--snake-to` = hlava v 62 % okna). Vrstva v `<main>` se `z-index: -1` a `overflow: clip` (nepřidá
délku stránky). Bez podpory scroll timeline / reduced / klidný režim = celá čára stojí; bez JS nic. Nešlo složit
z existujících efektů: `data-rule` kreslí rovnou čáru v jedné sekci. Pro starter: `data-snake` (strany, šířka,
blur, poloha hlavy v parametrech) + probe (čára nezvětší stránku, v reduced bez pohybu).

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
| 3. `/` | 99 · 100 · 100 · 100 | 94 / 150 ms | 754 ms `h1 span.ht` | 826 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 12,9 obr. | PROŠLO |
| 3. `/en/` | 99 · 100 · 100 · 100 | 86 / 150 ms | 754 ms `h1 span.ht` | 826 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,2 obr. | PROŠLO |
| 4. `/` | 100 · 100 · 100 · 100 | 80 / 150 ms | 754 ms `h1 span.ht` | 827 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 12,9 obr. | PROŠLO |
| 4. `/en/` | 100 · 100 · 100 · 100 | 60 / 150 ms | 754 ms `h1 span.ht` | 827 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,2 obr. | PROŠLO |
| 5. `/` | 100 · 100 · 100 · 100 | 87 / 150 ms | 754 ms `h1 span.ht` | 827 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,0 obr. | PROŠLO |
| 5. `/en/` | 100 · 100 · 100 · 100 | 11 / 150 ms | 753 ms `h1 span.ht` | 827 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,2 obr. | PROŠLO |
| 6. `/` | 99 · 100 · 100 · 100 | 68 / 150 ms | 1535 ms `h1 span.ht` | 829 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,4 obr. | PROŠLO |
| 6. `/en/` | 100 · 100 · 100 · 100 | 12 / 150 ms | 753 ms `h1 span.ht` | 829 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,6 obr. | PROŠLO |
| 7. `/` | 99 · 100 · 100 · 100 | 75 / 150 ms | 754 ms `h1 span.ht` | 829 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,4 obr. | PROŠLO |
| 7. `/en/` | 99 · 100 · 100 · 100 | 101 / 150 ms | 753 ms `h1 span.ht` | 829 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,6 obr. | PROŠLO |
| 8. `/` | 99 · 100 · 100 · 100 | 102 / 150 ms | 755 ms `h1 span.ht` | 797 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,3 obr. | PROŠLO |
| 8. `/en/` | 100 · 100 · 100 · 100 | 55 / 150 ms | 753 ms `h1 span.ht` | 797 KB / 6 MB | piny 0/2, řízený 6,3/10 obr., délka 13,5 obr. | PROŠLO |

Úkol 8: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK, invariants 20 varování pokrytí (min / desktop 34,4 %,
/en/ desktop 38,8 %), brána 13 min 15 s, GPU ano. Ukázka beze změny (99 = horší z obou stránek).
Úkol 7: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK, invariants 22 varování pokrytí (min / desktop 40,2 %,
/en/ desktop 34,9 %), brána 13 min 30 s, GPU ano. Ukázka beze změny (99 = horší z obou stránek).
Úkol 6: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK, invariants 21 varování pokrytí, brána 13 min 29 s, GPU ano.
Po bráně jen číslo v Ukázce 100 → 99 (výsledek této brány, horší z obou stránek).
Úkol 5: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK, invariants 18 varování pokrytí, brána 13 min 9 s, GPU ano.
Úkol 4: CLS při scrollu 0, 0 chyb konzole, bez JS 0 skrytých, probe registry / cls / header / calm / fonts OK,
invariants OK (23 varování pokrytí), doba brány 13 min 8 s, GPU ano.
Úkol 3: vše OK, invariants 18 varování pokrytí, doba brány 13,5 min. Build s `BASE_PATH=/romp-solutions-web/` ověřen
(žádný odkaz mimo base, 3D logo, přepínač jazyka, 0 chyb, 0 × 404 při servírování z podadresáře).
Úkol 2: CLS při scrollu 0 všude, 0 chyb konzole, bez JS 0 skrytých. Probe registry, cls, header, calm, fonts OK;
invariants OK, **20 varování** pokrytí (30–50 %). Doba `npm run gate` 14 min. GPU: ano.
**TBT na tomto stroji hodně kolísá** (stejný build 20–330 ms mezi běhy Lighthouse; dlouhé úlohy bez skriptu kolem
prvního vykreslení). Před nasazením změřit znovu, u nových sekcí hlídat rezervu.

## Zbývá
- **Texty** od Tonyho (všechny `TODO text` v `src/data/site.ts`), **kontakty** (e-mail, telefon).
  Při psaní finálních textů držet cílovku: přínos pro zákazníka, ne technologie (5. kolo).
- **Formulář:** napojení (Web3Forms / Formspree / vlastní backend), pak změnit zprávu `notConnected`.
- **Repozitář:** `https://github.com/ROMP-Solutions/romp-solutions-web` (založil Tony), větev `main`, push 2026-11-29.
  Projektová stránka → web na `https://romp-solutions.github.io/romp-solutions-web/`. Nastavit v repu (Tony):
  Pages → Source: GitHub Actions; proměnné `SITE_URL=https://romp-solutions.github.io`, `BASE_PATH=/romp-solutions-web/`;
  pak Actions → Run workflow. S vlastní doménou později `SITE_URL=https://domena.cz`, `BASE_PATH=/`.
- Čísla v Ukázce aktualizovat po každém měření (ručně z brány, horší z obou stránek; zvážit generování z `gate.json`).
- Zástupné výšky `.cv` sekcí v `site.css` přeměřit při velké změně obsahu.
- 3D logo na skutečném iPhonu / Safari neověřené (Playwright WebKit nemá OffscreenCanvas → 2D skládání).
- `src-originals/` (originály portrétů, skripty, modely) není v gitu – rozhodnout, kam patří.
