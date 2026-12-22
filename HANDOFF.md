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
| 8. weby (Sladovna, Pan Kravata, Kellman), pak MADMONQ a Blendscan na konci; apecka.com vyřazena | 7d5dabb | 23:42 | 00:15 | ~35 min (agent; 1× plná brána, 1× zastavená kvůli další úpravě) | __ h |
| 9. obsah podle nových pravidel: služba 04 „3D konfigurátory produktů“, služby 02 a 03 přejmenované, tým, typy projektu, text o osobních údajích, patička se společnou značkou, meta description (pravidla zvlášť: 312a3d1; mezi tím starter:update 6b18020) | d7df949 | 2026-12-08 21:35 | 2026-12-09 23:40 | ~1 h 15 min (agent; 2× plná brána à 14 min – 1. NEPROŠLA na rozpočet scrollu = chyba měření stohu, opraveno ve starteru F6; čekání na starter mimo čas agenta) | Tonyho čas: __ h |
| 10.0 rozdělané změny v repu před logem: nic k commitu (jen netrackované `src-originals/`, zůstává mimo git – Tony) | – | 2026-12-22 16:55 | 17:05 | ~10 min (agent; kontrola stavu repa, plán) | Tonyho čas: __ h |
| 10.1 logo v2 (patch od Tonyho): noha kopíruje bříško P, díra v P se stěnami, matná kapka, tmavší boky P, „ROMP Solutions“ v hlavičce | 79085eb | 17:05 | 18:18 | ~1 h 15 min (agent; 3× plná brána – 1. a 2. NEPROŠLA na TBT = výkyv stroje, viz Měření; A/B před / po patchem) | Tonyho čas: __ h |
| 10.2 značka v mobilní hlavičce: logo + „ROMP“ vlevo, vypínač animací bez viditelného textu | 64e6a35 | 18:18 | 18:36 | ~20 min (agent; 1× plná brána) | Tonyho čas: __ h |
| 10.3 úklid: BRIEF (10. kolo), HANDOFF (hashe, popis hlavičky a nohy, nález pro starter, Zbývá) | cc86bd7 | 18:36 | 18:52 | ~15 min (agent; 1× plná brána) | Tonyho čas: __ h |
| 11.1 logo 3D: mezera pod bříškem (`BEVEL.s` 0,022 → 0,008) a matné boky nohy (`RED.side`) – **commit s výjimkou bez prošlé brány (Tony)** | 7f3570b | 21:42 | 23:00 | ~1 h 20 min (agent; 2× plná brána NEPROŠLA na TBT = stroj, A/B 5× před / po) | Tonyho čas: __ h |
| 11.2 čísla v Ukázce: beze změny (99, Tony – brány zkreslené), HANDOFF – **commit s výjimkou bez prošlé brány (Tony)** | (tento) | 23:00 | 23:25 | ~25 min (agent; 1× plná brána) | Tonyho čas: __ h |

## Hotovo
### 11. kolo: rozhodnutí k nálezům loga 3D (2026-12-22, Tony)
- **1. Mezera pod bříškem:** `scene.ts` `BEVEL.s` 0,022 → 0,008 (`BEVEL.t` 0,03 beze změny; `logo.ts`, `legFill`
  a kamera beze změny). Desktop 1440×900, GPU, p = 1, stejné měření jako v 10. kole: mezera ve 3D **9–11 px → 15–16 px**
  (2D 20–22 px, tj. ~73 %; zbytek = perspektiva, nedorovnáno). Ukazatel vlevo 15–18 px (dřív 9–12), vpravo 8–15 px
  (dřív 3–10). Přechod výplně na 3D nohu (p 0,86 → 0,87, plochá výplň bez zkosení → noha se zkosením): obrys nohy
  poskočí o 2–3 px nahoru / doleva (redBox 289/423/542/610 → 287/420/543/610; se starým zkosením 5–6 px:
  → 284/417/546/611).
- **2. Odlesk na horní hraně nohy:** `RED.side` = { k 0,45, emissive 0,3, env 0,2, rough 0,85 } (`RED.stream`, `RED.drop`
  beze změny). p = 1, ukazatel uprostřed: horní hrana dřív #ED6B77 (relativní jas 0,30, o 23 % světlejší než čelo =
  světlá linka), teď #EE4E62 (0,245 ≈ čelo 0,243, méně sytá) → žádná světlá linka. Boky s ukazatelem u okraje: pravý bok
  (ukazatel vlevo) #F26271 → #EE495D (jas 0,237, od čela ho odliší hlavně menší sytost), levý bok (vpravo) #D35462 →
  #C63549 (0,151, zřetelně tmavší). Čelo nohy ve všech polohách přesně #FF3355; 0 chyb konzole.
- Snímky a čísla `screens/logo-11/` (`3d-p1-ukazatel-stred / vlevo / vpravo`, `3d-p086` / `3d-p087` přechod, `zoom-*`
  = výřez nohy 3×; `pred-zoom-*` = staré `RED.side`, `pred-bevel-*` = staré zkosení; `report*.json`).
- **Brána NEPROŠLA 2× na TBT** (viz Měření), commit s výjimkou na pokyn Tonyho (7f3570b).
- **3. Čísla v Ukázce: beze změny (Tony).** Z brány po úkolech 1–2 (2026-12-22 22:53) by vyšlo 81/100 (horší z mediánů:
  `/` 81, `/en/` 97), 0,8 MB, posun 0, přístupnost a SEO 100 – změřeno na stroji s hrou a aplikacemi na GPU (brána
  NEPROŠLA). Tony: nechat 99 / 0,8 MB / 0 s datem a zdrojem z brány 2026-12-09, převzít čísla až z čisté brány.
  V `src/data/site.ts` jen komentář u zdroje (proč neaktualizováno).
- **4. HANDOFF:** nálezy loga přesunuté ze Zbývá sem (body 1 a 2), mezera před / po a čísla bran v Měření.
- **`src-originals/team/`** v gitu (Tony 2026-12-22): originály portrétů `antonin.jpg`, `simon.jpg` a skripty úprav
  `enhance.py` (Real-ESRGAN + GFPGAN), `cut2.py` (rembg), `compose2.py` (portrét na pozadí #16171B); modely v repu nejsou.

### 10. kolo: logo v2 podle feedbacku zvenku (2026-12-22, Tony)
Feedback: logo se čte jako „Pomp“, díra v P vypadá namalovaná, kapka je moc lesklá.
- **0. Rozdělané změny:** v repu žádné sledované změny, stash prázdný; jediné netrackované `src-originals/`
  (originály portrétů + skripty) zůstává mimo git (Tony). Nic necommitnuto.
- **1. Logo v2** (patch `romp-logo-v2.patch` od Tonyho, aplikovaný beze změny): noha R = horní hrana kopíruje bříško P
  s mezerou 3,24 (oblouk r 23,76 kolem středu bříška), `LOGO.r` / `pivot.r` / `LOGO.shape.r` (start / flat / arc / foot)
  v `logo.ts`; z něj 2D vrstvy hera, logo v hlavičce, `favicon.svg` a `romp-doplnek.svg`. `scene.ts`: otvor P opačným
  směrem než obrys (jinak bez stěn), dobarvení nohy = noha ořezaná kruhem (noha je nahoře konkávní), kapka vlastní
  `MeshStandardMaterial` (matná, stejný typ = žádný nový program), boky P tmavší (× 0,5, roughness 0,6, env 0,7).
  Nápis v hlavičce „ROMP Solutions“ místo „omp Solutions“. Dráha `motionAt`, délka hera, `--tah` a barvy beze změny.
  Dorovnané komentáře (`scene.ts`, `index.ts`), které nohu popisovaly jako rovnoběžník / šikmé pruhy.
- **Ověření** (desktop 1440×900, GPU AMD RX 6600, snímky `screens/logo-v2/`, čísla `report.json`; „před“ = build d7df949):
  p 0 kapka bez lesklých bodů (0 px, před 1261 px), v otvoru P levá vnitřní stěna (před bez stěn); p 0,72 výplň = kruh
  uvnitř nohy, p 0,8 výplň v tvaru nohy, v mezeře pod P 0 červených px; p 1 čelo nohy #FF3355, mezera pod bříškem
  2D 20–22 px / 3D 9–11 px, čelo nohy 3D × 2D 0–2 px (289/423/544/610 vs 289/423/542/610), čelo P 1–2 px;
  ukazatel vlevo / vpravo: noha P neprotíná (min. mezera 9 / 3 px). `?nogl`, reduced, klidný režim, bez JS = nové 2D logo, 0 chyb.
- **2. Značka v mobilní hlavičce** (`site.css`, blok `max-width: 899.98px`): pod 900 px vlevo logo 30 px + „ROMP“
  (odkaz na začátek stránky, „Solutions“ skryté, nápis 1,5rem), pak vypínač animací, jazyk a CTA beze změny. Vypínač
  jen jako vypínač: text „Bez animací“ / „Reduce motion“ zůstává v tlačítku jako přístupný název, šířka 44 px ho za
  dráhou ořízne (`overflow: hidden`; komponenta knihovny se nemění). `--header-h` 64 px beze změny. „ROMP“ se vejde
  i na 360 px. Ověřeno `/` a `/en/` na 360 / 390 / 412 / 899 px (+ reduced a bez JS na 360 px): vodorovné přetečení
  0 px, hlavička 64 px, prvky se nepřekrývají a nejsou mimo hlavičku, všechny cíle ≥ 44 × 44 px, vypínač dohledatelný
  podle názvu (role button), bez JS skrytý; snímky `screens/header-mobile/`. Probe `header` OK (1440, 390, 360 px).
- **3. Úklid:** BRIEF (úpravy 10. kola, logo v §5), HANDOFF (hashe commitů, popis hlavičky a dobarvení nohy, Zbývá).
- **Nálezy (neměněno, čeká na Tonyho):** ve 3D je mezera pod bříškem poloviční proti 2D – zkosení (`bevelSize` 0,022 =
  ~4 px) rozšíří obrys P i nohy (tak i před patchem). Horní zkosená hrana nohy má tenký růžový odlesk (p 1: 196 px,
  s ukazatelem až 345 px; před patchem 203 px) – boky nohy (`RED.side`) by šly zmatnit jako kapka. → Obojí opraveno
  v 11. kole.

### Kandidát do nálezů starteru: díra v ExtrudeGeometry
ExtrudeGeometry: díra musí mít opačný směr než obrys, jinak u obrysu po směru hodin chybí její stěny (three.js směr
děr u takového obrysu neopraví → stěny otvoru mají normály dovnitř a backface culling je skryje, díra vypadá
namalovaná). Týká se `registerShape()` / plochých tvarů jádra s otvorem; pro starter: test, že díra má stěny
(počet trojúhelníků boků otvoru > 0, nebo snímek zboku).

### 9. kolo: obsah podle pravidel „Kdo jsme“ a „Právní minimum“ (2026-12-08/09, Tony)
Jen obsah, žádné nové efekty; layout jen tam, kde to obsah vyžadoval. Pravidla v CLAUDE.md commitnutá zvlášť (312a3d1).
- **Soubory:** `src/data/site.ts` (CZ i EN), `src/components/Home.astro` (seznam karty jen když není prázdný, text
  o osobních údajích pod formulářem, právní řádek v patičce), `src/styles/site.css` (`.footer-legal`, zástupné výšky `.cv`).
- **Služby (`data-stack`, 4 karty):** nadpis „Čtyři věci…“; 01 Weby na míru + věta o interaktivním 3D (doklad: 3D logo
  v heru; začátek zkrácen na „Web, který…“, aby karta na mobilu nepřibyla o řádek); 02 „Doplňky a úpravy Shoptet /
  Shopify“ (doplňky, šablony, převod na Shopify, sklady a dopravci; „přes dva roky“ = simonhrdy.com, ověřeno
  2026-12-08); 03 „Automatizace a napojení“ (jen doklady: bot MADMONQ, Blendscan; nic o účetních systémech; 3 položky);
  **04 „3D konfigurátory produktů“** (znění od Tonyho, bez seznamu, `demo: '[DOPLNIT: odkaz na demo]'` – nezobrazuje se).
  `--stack-top` 15vh a offsety beze změny. Max. výška karty pro 4 karty: desktop 1440×900 699 px (nejvyšší karta 479),
  mobil 412×823 653 px (nejvyšší 603 ≤ cíl 630); 0 varování `stack … se nevejde`; karta 04 na konci stohu celá čitelná.
- **Délka sekce služeb (před → po):** desktop `/` 2405 → 2983 px (2,67 → 3,31 obr.), `/en/` 2439 → 3043 px
  (2,71 → 3,38 obr.); mobil 412×823 `/` 2298 → 2725 px (2,79 → 3,31 obr.), `/en/` 2327 → 2778 px (2,83 → 3,38 obr.).
  Řízený scroll (nové měření F6, desktop): `/` 2,49 → 3,14 obr., `/en/` 2,53 → 3,20 obr. (+0,65 = čtvrtá karta);
  stav „před“ změřen na buildu 6b18020 bez změn obsahu.
- **Tým:** Antonín = animované weby, webové aplikace, 3D konfigurátory; Šimon = Shoptet e-shopy a doplňky, mobil
  a přístupnost. Úvod týmu bez slova „agentura“. U projektů dál bez „kdo co dělal“.
- **Kontakt:** typy projektu = služby + „Jiné“ (5 dlaždic, mřížka 3 sloupce beze změny); pod formulářem text o zpracování
  osobních údajů (účel, právní základ, doba uložení `[DOPLNIT]`, správci, práva, ÚOOÚ), bez checkboxu.
  „Odpovíme do dvou pracovních dnů“ = slib Tonyho, 12/2026 (komentář v datech).
- **Patička:** „ROMP Solutions je společná značka dvou podnikatelů: … IČO …, místo podnikání …“ (CZ i EN, `owners`
  v datech), claim podle nových služeb, „© 2026 ROMP Solutions“ beze změny.
- **Meta description** CZ 143 / EN 150 znaků (weby, Shoptet / Shopify, automatizace, 3D konfigurátory).
- **Kontrola textů:** jediný nález „agentura“ (úvod týmu) opraven; čísla mají zdroj (komentáře v `site.ts`).
- **Zástupné výšky `.cv`** přeměřené (mobil 390–412 / desktop 1280–1440 px, výška obsahu): kontakt 1600 → 2040 /
  840 → 1160 px, patička 194 → 330 / 124 → 192 px, tým mobil 1390 → 1460 px. U projektů zůstalo 2630 (mobil) /
  2850 (desktop), i když měření vyšlo opačně (mobil 2826–2893, desktop 2569–2684) – Tony: neměnit v tomto úkolu.
- **Ukázka:** čísla z brány 2026-12-09 beze změny (99/100, 0,8 MB, 0), jen datum a zdroj.

#### Všechny [DOPLNIT] (web s nimi nenasazovat)
| Kde (`src/data/site.ts`) | Co | Na stránce |
|---|---|---|
| `owners[0].ico` | IČO Antonína Pecky | patička |
| `owners[0].place` | místo podnikání Antonína Pecky | patička |
| `owners[1].ico` | IČO Šimona Hrdého | patička |
| `owners[1].place` | místo podnikání Šimona Hrdého | patička |
| `contact.form.privacy` (CZ i EN) | doba uložení osobních údajů | pod formulářem |
| `configuratorDemo` → `services.items[3].demo` | odkaz na demo 3D konfigurátoru | nezobrazuje se |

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
- **Stránky** `/` a `/en/` z `src/components/Home.astro`; hlavička: logo vlevo (desktop i mobil), navigace (desktop), EN/CZ, CTA, klidný režim.
- **Sekce (pořadí):** hero (3D logo uprostřed, nadpis po stranách, bílé CTA) → 01 Služby (`data-stack`: weby,
  Shoptet / Shopify, integrace a automatizace s doklady z projektů) → 02 Ukázka (co se stalo, přepínač animací =
  klidný režim, ověřená čísla) → 03 Reference „Na čem jsme pracovali“ (4 okna prohlížeče s celostránkovým screenshotem:
  hover / fokus projede web, na dotyku jede se scrollem; karta Discord bota MADMONQ; řádky Blendscan, MCDM) → 04 Tým
  (PNG portréty, `data-reveal="circle"`, paralaxa sloupců v CSS) → 05 Postup (časová osa 4 kroků, osa se kreslí CSS
  scroll-driven) → 06 Kontakt (červený šikmý panel + formulář s dlaždicemi a čipy, neodesílá) → patička.
  Priorita obsahu (Tony): weby → doplňky → integrace. Hlavní CTA = bílé zkosené tlačítko s červeným tahem.
  Hero: „Weby, e-shopy a integrace na míru.“ (ne jen scroll weby, bez „malých firem“). Hlavička: logo + nápis
  „ROMP Solutions“ (Bricolage, „ROMP“ 800 zúžené, „Solutions“ 300; `.site-wordmark`, aria-hidden; 10. kolo: dřív R z loga
  + „omp“, četlo se jako „Pomp“); pod 900 px jen „ROMP“ a vypínač animací bez viditelného textu (přístupný název zůstává).
  Hlavička = pás přes celou šířku, obsah zarovnaný na šířku `.wrap` (i na širokých monitorech), pozadí s rozmazáním až po
  odscrollování (`html.scrolled`). Nadpis hera po řádcích (`|` v datech = konec řádku na desktopu, max. 4,75rem).
  Nápověda ke scrollu (`[data-hint]` v heru, vpravo dole): po 2,5 s bez scrollu na začátku / v heru, při scrollu zmizí.
- **Redesign „geometrie z loga“** (`site.css`, hlavička souboru): tvar tahu `--tah`, odznaky čísel sekcí, zkosená
  tlačítka a čipy (`::before` se skewX), seříznuté rohy karet / oken / formuláře, šikmé pozadí Ukázky, panel kontaktu.
- **3D logo** `src/site-effects/logo3d/` (index.ts = hlavní vlákno a 2D vrstvy, worker.ts, scene.ts = three.js, logo.ts =
  geometrie + dráha `motionAt()`): na začátku červená kapka, z ní při scrollu vytečou proudy (trubičky, jedna geometrie),
  krouží proti otáčení P (P se otočí o 360°) širším vírem bez průniku písmenem, oběhnou před P a stáhnou se do středu
  nohy R; z jejího středu se kruhově rozlije červená do tvaru nohy (tvar nohy ořezaný kruhem, počítaný ve workeru;
  horní hrana nohy kopíruje bříško P, 10. kolo;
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
| 9. `/` | 99 · 100 · 100 · 100 | 111 / 150 ms | 753 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,1/10 obr. (nové měření), délka 14,33 obr. | PROŠLO |
| 9. `/en/` | 99 · 100 · 100 · 100 | 92 / 150 ms | 753 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,2/10 obr. (nové měření), délka 14,54 obr. | PROŠLO |
| 10.1 `/` | 100 · 100 · 100 · 100 | 61 / 150 ms | 1530 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,1/10 obr., délka 14,33 obr. | PROŠLO |
| 10.1 `/en/` | 100 · 100 · 100 · 100 | 56 / 150 ms | 753 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,2/10 obr., délka 14,54 obr. | PROŠLO |
| 10.2 `/` | 100 · 100 · 100 · 100 | 86 / 150 ms | 753 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,1/10 obr., délka 14,33 obr. | PROŠLO |
| 10.2 `/en/` | 100 · 100 · 100 · 100 | 54 / 150 ms | 752 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,2/10 obr., délka 14,54 obr. | PROŠLO |
| 10.3 `/` | 100 · 100 · 100 · 100 | 63 / 150 ms | 1531 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,1/10 obr., délka 14,33 obr. | PROŠLO |
| 10.3 `/en/` | 100 · 100 · 100 · 100 | 53 / 150 ms | 753 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,2/10 obr., délka 14,54 obr. | PROŠLO |
| 11.1 `/` | 81 · 100 · 100 · 100 | 764 / 150 ms | 754 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,1/10 obr., délka 14,33 obr. | NEPROŠLO (výjimka Tony) |
| 11.1 `/en/` | 97 · 100 · 100 · 100 | 191 / 150 ms | 753 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,2/10 obr., délka 14,54 obr. | NEPROŠLO (výjimka Tony) |
| 11.2 `/` | 91 · 100 · 100 · 100 | 389 / 150 ms | 754 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,1/10 obr., délka 14,33 obr. | NEPROŠLO |
| 11.2 `/en/` | 97 · 100 · 100 · 100 | 180 / 150 ms | 755 ms `h1 span.ht` | 798 KB / 6 MB | piny 0/2, řízený 3,2/10 obr., délka 14,54 obr. | NEPROŠLO |

Úkol 11.1: tabulka = 2. brána (2026-12-22 22:53, 14 min 18 s). 1. brána (22:02, 14 min 10 s): `/` 88 · 100 · 100 · 100,
TBT 465 ms; `/en/` 99 · 100 · 100 · 100, TBT 117 ms. Obě: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK,
invariants 19 varování pokrytí, GPU ano. TBT jednotlivých běhů s GPU 74–843 ms, bez GPU `/` 114–134 ms, `/en/` 19–24 ms;
TBT dělá dlouhá úloha bez skriptu kolem 600–760 ms (3D logo startuje až po LCP + nečinnosti ~2,3 s ve workeru).
Na stroji běžela hra (FishaoGame), WebView `sidekick.exe` (15 % GPU), Wallpaper Engine, Steam, Discord – Tony je
nezavřel. **A/B Lighthouse 5× na stránku, střídavě:** A = `cc86bd7` (před) `/` medián 274 ms (47–555), `/en/` 133 ms
(31–189); B = se změnou `/` 353 ms (89–604), `/en/` 155 ms (115–461) → rozsahy se překrývají, rozpočet nesplní ani A,
který v 10.3 prošel s 63 ms. **Commit s výjimkou (Tony 2026-12-22): bránu zopakovat na stroji bez aplikací na GPU.**

Úkol 11.2 (brána 2026-12-22 23:15, 14 min 16 s, s Ukázkou 81/100 – pak na pokyn Tonyho vráceno na 99, zbyl jen
komentář; commit s výjimkou): CLS 0, 0 chyb, bez JS
0 skrytých, všechny probe OK, invariants 19 varování pokrytí, GPU ano. TBT běhů s GPU `/` 296 / 389 / 646 ms,
`/en/` 609 / 180 / 133 ms; bez GPU 113 / 13 ms. Stejná příčina jako 11.1 (aplikace na GPU běžely dál).

Úkol 10.3 (jen dokumentace): CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK, invariants 18 varování pokrytí (min
/ a /en/ desktop 38,3 %, mobil 59,5 / 65,1 %), brána 13 min 46 s (2026-12-22 18:50), GPU ano.

Úkol 10.2: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK (header bez nálezu na 1440 / 390 / 360 px), invariants
18 varování pokrytí (min / a /en/ desktop 38,3 %, mobil 59,5 / 65,1 % bez varování), brána 13 min 45 s (2026-12-22 18:34), GPU ano.

Úkol 10.1: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK, invariants 18 varování pokrytí (min / desktop 38,3 %,
/en/ desktop 38,3 %, mobil 59,5 / 65,1 % bez varování), brána 13 min 46 s (2026-12-22 18:17), GPU ano. **1. a 2. brána
NEPROŠLY na TBT** (`/en/` 415 ms, pak `/` 582 ms; Perf 85): jedna dlouhá úloha bez skriptu kolem prvního vykreslení
(60–918 ms). A/B Lighthouse 5× na stránku, střídavě: build před patchem `/` medián 411 ms, `/en/` 118 ms; s patchem 112 /
115 ms → patch TBT nezhoršuje. Příčina: na stroji běžely aplikace na GPU (Wallpaper Engine, hra); po zavření hry TBT
51–63 ms ve všech 6 bězích. **Pravidlo pro měření: před bránou zavřít aplikace, které používají GPU.**
LCP `/` 1530 ms = simulace Lighthouse (stejný prvek, jako v 6. kole), Perf 100.

Úkol 9: CLS 0, 0 chyb, bez JS 0 skrytých, všechny probe OK, invariants 19 varování pokrytí (min / desktop 38,3 %
(8. kolo 34,4 %), /en/ desktop 38,3 % (8. kolo 38,8 %, −0,5 p. b., pořád pásmo varování), mobil bez varování), stoh
„4 karet“ OK, brána 14 min 1 s (2026-12-09 22:28), GPU ano. **Řízený scroll od starteru aa5c6b9 = sjednocení intervalů
držení** (dřív se stoh karet počítal N×: 1. brána tohoto kola NEPROŠLA s 10,7 / 10,9 obr. – chyba měření, ne webu;
čísla 1.–8. kola v tabulce jsou starým měřením, 8. kolo novým měřením 2,49 / 2,53 obr.).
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
prvního vykreslení). Před nasazením změřit znovu, u nových sekcí hlídat rezervu. 10. kolo: příčinou byly aplikace na GPU
(Wallpaper Engine, hra) – **před bránou je zavřít** (pak TBT 1–100 ms ve všech 18 bězích tří bran).

## Zbývá
- **BLOKUJÍCÍ pro produkci:** Demo 3D konfigurátoru + odkaz v kartě 04 (`configuratorDemo` v `src/data/site.ts`,
  teď `[DOPLNIT: odkaz na demo]`, na stránce se nezobrazuje). Bez živého dema web nenasazovat (CLAUDE.md).
- **BLOKUJÍCÍ pro produkci:** `[DOPLNIT]` v patičce (IČO a místo podnikání obou podnikatelů) a doba uložení osobních
  údajů v textu pod formulářem (CZ i EN); úplný seznam v 9. kole.
- **Samostatný úkol (mimo tento repozitář):** CV weby uvádějí „ROMP Solutions s.r.o.“ a „Zakládání firmy“, což odporuje
  pravidlu „společná značka dvou OSVČ“: `apecka-cv/src/data/cv.ts` ř. 66 (EN) a 126 (CZ), `Rountman_CV/src/data/cv.ts`
  ř. 66 (EN) a 126 (CZ).
- **Vysoká priorita (neblokující):** Stack služeb na 375×667 ořezává karty o 28–125 px (CZ i EN, už od 3 karet) –
  text není čitelný. Navrhnout řešení (mobilní varianta bez stohu pod výšku okna ~700 px, nebo kratší texty).
  Snímky `screens/se-375x667/pred/` (3 karty) a `screens/se-375x667/po/` (4 karty). Max. výška karty 534 → 524 px;
  ořez karet 01–03 před: CZ 98 / 44 / 123, EN 98 / 71 / 123; po: CZ 108 / 28 / 74, EN 108 / 54 / 125; karta 04 se vejde.
- **Texty** od Tonyho (všechny `TODO text` v `src/data/site.ts`), **kontakty** (e-mail, telefon).
  Při psaní finálních textů držet cílovku: přínos pro zákazníka, ne technologie (5. kolo).
- **Formulář:** napojení (Web3Forms / Formspree / vlastní backend), pak změnit zprávu `notConnected`.
- **Repozitář:** `https://github.com/ROMP-Solutions/romp-solutions-web` (založil Tony), větev `main`, push 2026-11-29.
  Projektová stránka → web na `https://romp-solutions.github.io/romp-solutions-web/`. Nastavit v repu (Tony):
  Pages → Source: GitHub Actions; proměnné `SITE_URL=https://romp-solutions.github.io`, `BASE_PATH=/romp-solutions-web/`;
  pak Actions → Run workflow. S vlastní doménou později `SITE_URL=https://domena.cz`, `BASE_PATH=/`.
- **Brána bez výjimky:** commity 11.1 a 11.2 bez PROŠLO (TBT = stroj s hrou a aplikacemi na GPU). Před nasazením
  `npm run gate` znovu na stroji bez aplikací na GPU (nebo na jiném stroji) a z ní čísla v Ukázce (teď 99 z brány
  2026-12-09; brány 11. kola zkreslené, Tony: nepřebírat).
- Čísla v Ukázce aktualizovat po každém měření (ručně z brány, horší z obou stránek; zvážit generování z `gate.json`).
- Zástupné výšky `.cv` sekcí v `site.css` přeměřit při velké změně obsahu.
- 3D logo na skutečném iPhonu / Safari neověřené (Playwright WebKit nemá OffscreenCanvas → 2D skládání).
