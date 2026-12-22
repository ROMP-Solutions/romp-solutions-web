/**
 * Obsah webu ROMP Solutions (CLAUDE.md: obsah jen v src/data/*.ts, nikdy natvrdo v komponentách).
 *
 * TODO text: všechny texty jsou PRACOVNÍ (napsal agent z CV webů apecka.com a simonhrdy.com, 2026-11-29).
 * Finální texty dodá Tony. U projektů se neuvádí, kdo co dělal (přání Tonyho 2026-11-29).
 * Kontakty (e-mail, telefon) zatím chybí → na stránce se nezobrazí (žádné zástupné kontakty).
 *
 * ROMP Solutions = společná značka dvou podnikatelů (OSVČ, smlouva o společnosti), ne s.r.o. ani agentura
 * (CLAUDE.md „Kdo jsme a co nabízíme“, „Právní minimum webu“). Chybějící údaj = [DOPLNIT: co] → nenasazovat.
 *
 * Cílovka = lidé, kteří chtějí web / e-shop, ne vývojáři (feedback 2026-11-29): žádné názvy technologií, frameworků
 * ani GitHub; místo toho co zákazník dostane. Technické názvy jen ty, které zákazník zná (Shoptet, Shopify, Discord).
 *
 * Nadpisy: *slovo* = druhý tón nadpisu (tenký řez + jiná barva), viz rich() v src/components/Home.astro.
 */

export type Lang = 'cs' | 'en';

const contact = {
  email: '', // TODO: e-mail firmy
  phone: '', // TODO: telefon
};

/** podnikatelé za značkou (patička, správci osobních údajů); IČO a místo podnikání dodá Tony */
const owners = [
  { name: 'Antonín Pecka', ico: '[DOPLNIT: IČO]', place: '[DOPLNIT: místo podnikání]' },
  { name: 'Šimon Hrdý', ico: '[DOPLNIT: IČO]', place: '[DOPLNIT: místo podnikání]' },
];

/** služba 04 je na produkci až s živým demem (CLAUDE.md); odkaz se zatím na stránce nezobrazuje */
const configuratorDemo = '[DOPLNIT: odkaz na demo]';

/**
 * Projekty z CV webů obou majitelů.
 * kind: 'scroll' = celostránkový screenshot, který se v rámečku posouvá (hover / fokus, na dotyku se scrollem);
 *       'still' = statický náhled; 'bot' = karta Discord bota; 'app' = karta mobilní aplikace (stylizovaný telefon).
 * shot: soubor v src/assets/projects/ (celostránkové screenshoty živých webů, pořídil agent 2026-11-29).
 */
type Project = {
  name: string;
  kind: 'scroll' | 'still' | 'bot' | 'app';
  url?: string;
  domain?: string;
  shot?: 'kellman' | 'pankravata' | 'sladovna';
  /** štítky = co web / projekt umí pro zákazníka, ne technologie (feedback 2026-11-29: „působí to pro vývojáře“) */
  tags: string[];
  text: string;
};

const cs = {
  lang: 'cs' as Lang,
  path: '/',
  name: 'ROMP Solutions',
  title: 'ROMP Solutions – weby na míru, doplňky pro Shoptet a Shopify, integrace',
  description: 'Weby na míru s animacemi, doplňky a úpravy pro Shoptet a Shopify, automatizace a napojení služeb a 3D konfigurátory produktů. Česky i anglicky.',
  langSwitch: { href: '/en/', label: 'EN', description: 'přepnout do angličtiny', lang: 'en' },
  // feedback 2026-11-29: „klidný režim“ nikdo nemusí znát → co tlačítko dělá (aria-pressed = zapnuto)
  calmLabel: 'Bez animací',
  nav: [
    { label: 'Služby', href: '#sluzby' },
    { label: 'Projekty', href: '#projekty' },
    { label: 'Postup', href: '#postup' },
  ],
  cta: { label: 'Poptat web', href: '#kontakt' },
  logoAlt: 'ROMP Solutions – úvod',
  hero: {
    /** dvě části nadpisu po stranách loga (desktop), na mobilu pod logem; | = konec řádku na desktopu */
    title: ['Weby,|e-shopy', 'a integrace|*na míru.*'],
    lead: 'Weby, které si lidé zapamatují, doplňky pro e-shopy na Shoptetu a Shopify a propojení systémů, které ušetří ruční práci.',
    scrollHint: 'Scrollujte',
  },
  services: {
    n: '01',
    kicker: 'Služby',
    title: 'Čtyři věci, které *děláme dobře.*',
    items: [
      {
        n: '01',
        title: 'Weby na míru',
        // doklad 3D: logo v heru tohoto webu (src/site-effects/logo3d)
        text: 'Web, který vypráví příběh firmy nebo produktu a ožívá, jak návštěvník posouvá stránku. Stavíme i interaktivní 3D, jako logo v úvodu tohoto webu.',
        forWho: 'Pro firmy a živnostníky, kteří chtějí web, který si lidé zapamatují a který vede k poptávce.',
        list: ['Animace při posouvání stránky a 3D prvky', 'Struktura a texty webu připravené s vámi', 'Rychlé načtení i na mobilu, ověřené před spuštěním', 'Čeština a angličtina, hosting i doména'],
      },
      {
        n: '02',
        title: 'Doplňky a úpravy Shoptet / Shopify',
        // „přes 2 roky“: simonhrdy.com („Přes 2 roky zkušeností s vývojem doplňků na Shoptet“, ověřeno 2026-12-08);
        // Shopify: Tonyho CV (úpravy Shopify šablony pro MADMONQ od 2022)
        text: 'Přes dva roky vyvíjíme doplňky pro Shoptet. Upravujeme šablony na Shoptetu i Shopify, převedeme e-shop na Shopify a napojíme ho na sklad a dopravce.',
        forWho: 'Pro e-shopy, kterým v šabloně chybí funkce, vzhled nebo napojení na další systém.',
        list: ['Doplňky na míru', 'Úpravy šablon Shoptet i Shopify', 'Převod e-shopu na Shopify', 'Napojení na sklady a dopravce'],
      },
      {
        n: '03',
        title: 'Automatizace a napojení',
        text: 'Propojíme web nebo e-shop se službami, které používáte, postavíme bota nebo aplikaci se serverovou částí. Když se něco dělá ručně a pořád dokola, hledáme, jak to zautomatizovat.',
        forWho: 'Pro firmy, které chtějí propojit web a e-shop s dalšími službami nebo se zbavit opakované práce.',
        // jen doklady z portfolia: MADMONQ (Discord bot, Tonyho CV „udržuji dodnes“), Blendscan (Android + serverová část);
        // nikdy napojení na účetní systémy (CLAUDE.md)
        list: ['Discord bot pro MADMONQ (udržujeme ho dodnes)', 'Napojení webu nebo e-shopu na další služby', 'Mobilní aplikace včetně serverové části (pro Blendlens)'],
      },
      {
        n: '04',
        title: '3D konfigurátory produktů',
        // bez čísel, referencí a slibů konverzí; karta bez seznamu (max. výška karty ve stohu); na produkci až s demem
        text: 'Zákazník si na webu nastaví rozměry, materiály a doplňky, vidí produkt ve 3D a hned zná cenu. Vám přijde poptávka s hotovou specifikací místo pěti e-mailů tam a zpátky. Funguje na Shoptetu, Shopify, WordPressu i vlastním webu.',
        forWho: 'Pro: zahradní domky, sauny, tiny houses, ploty a vrata, přístřešky, nábytek na míru.',
        list: [],
        demo: configuratorDemo,
      },
    ],
  },
  showcase: {
    n: '02',
    kicker: 'Ukázka',
    title: 'Tenhle web *je ukázka.*',
    lead: 'Netvrdíme, že umíme rychlé weby s animacemi. Právě jeden scrollujete.',
    happenedTitle: 'Co se právě stalo',
    happened: [
      'Text jste viděli dřív než logo. Animace loga se načetla až potom a na pozadí, takže stránku nezdržela.',
      'Animace se řídí tím, jak posouváte stránku, ne časovačem. Zastavíte se a zastaví se i ona.',
      'Obsah zůstane celý i bez animací. Vyzkoušejte si to:',
    ],
    toggle: { off: 'Vypnout animace', on: 'Zapnout animace', system: 'Animace máte vypnuté v systému' },
    // čísla z brány tohoto webu (npm run gate, screens/localhost/gate.md); aktualizovat po každém měření, jen ověřená
    metricsTitle: 'Naměřeno na tomto webu',
    // zdroj: screens/localhost/gate.md 2026-12-09 22:28 (CZ i EN 99 · 100 · 100 · 100; 798 KB po scrollu; CLS 0) – horší z obou stránek
    // 11. kolo (2026-12-22): brány zkreslené aplikacemi na GPU (NEPROŠLY na TBT, / 81–91) → Tony: nechat 99, převzít z čisté brány
    metricsSource: 'Měřeno 9. 12. 2026 na mobilu nástrojem Google Lighthouse (medián 3 měření), stažená data a posun obsahu při projetí celé stránky.',
    metrics: [
      { value: '99', unit: '/100', label: 'bodů za rychlost na mobilu podle měření Googlu. Rychlý web lidé nezavřou dřív, než se načte. Přístupnost i hodnocení pro vyhledávače 100/100.' },
      { value: '0,8', unit: 'MB', label: 'stáhne mobil za celý web až po patičku. Méně než jedna fotka z telefonu.' },
      { value: '0', unit: '', label: 'poskočení obsahu, když posouváte celou stránkou. Nic vám neuteče pod prstem.' },
    ],
  },
  projects: {
    n: '03',
    kicker: 'Reference',
    title: 'Na čem jsme *pracovali.*',
    lead: 'Weby, e-shopy, aplikace i boti. Najeďte na náhled a projeďte si celý web, kliknutím ho otevřete.',
    visit: 'Otevřít web',
    botOnline: 'Online',
    botApp: 'APP',
    botName: 'MadmonqGuard 2.0',
    items: [
      { name: 'Restaurace U Sladovny', kind: 'scroll', url: 'https://www.usladovnychrudim.cz/', domain: 'usladovnychrudim.cz', shot: 'sladovna', tags: ['Polední menu', 'Jídelní lístek'], text: 'Web restaurace v Chrudimi, kde se polední menu i jídelní lístek mění na jednom místě.' },
      { name: 'Pan Kravata', kind: 'scroll', url: 'https://pankravata.cz', domain: 'pankravata.cz', shot: 'pankravata', tags: ['Galerie fotek a videí', 'Objednání vystoupení'], text: 'Barevný web dětského kouzelníka a baviče: programy, galerie fotek a videí a objednání vystoupení.' },
      { name: 'Kouzelník Martin Kellman', kind: 'scroll', url: 'https://vaskouzelnik.cz', domain: 'vaskouzelnik.cz', shot: 'kellman', tags: ['Programy pro každou akci', 'Fotky a videa', 'Reference'], text: 'Web kouzelníka a moderátora: programy pro firemní akce, svatby i dětské oslavy, fotky, videa a reference.' },
      { name: 'MADMONQ', kind: 'bot', url: 'https://madmonq.com', domain: 'madmonq.com', tags: ['Discord', 'Automatizace'], text: 'Discord bot, který hlídá a automatizuje komunitu značky MADMONQ a který udržujeme dodnes.' },
      { name: 'Blendscan', kind: 'app', url: 'https://blendlens.com', domain: 'blendlens.com', tags: ['Mobilní aplikace', 'Serverová část v cloudu'], text: 'Aplikace pro Android pro studio rozšířené reality Blendlens, včetně serverové části.' },
      // MCDM (studentská platforma na GitHubu) vyřazena 2026-11-29: pro zákazníka slabá reference
    ] as Project[],
  },
  team: {
    n: '04',
    kicker: 'Tým',
    title: 'Dva lidé, *žádný prostředník.*',
    lead: 'Žádný obchodník ani projektový manažer mezi námi. Píšete přímo těm, kdo váš web navrhují a staví.',
    people: [
      { name: 'Antonín Pecka', photo: 'antonin' as const, role: 'Animované weby, webové aplikace a 3D konfigurátory', text: 'Navrhuje a staví weby, které ožívají při posouvání, webové aplikace a 3D konfigurátory produktů. Postará se o celou cestu od prvního návrhu po spuštění.', skills: ['Weby s animacemi', 'Webové aplikace na míru', '3D na webu', '3D konfigurátory produktů'] },
      { name: 'Šimon Hrdý', photo: 'simon' as const, role: 'E-shopy a doplňky pro Shoptet, mobil a přístupnost', text: 'Staví e-shopy a doplňky pro Shoptet. Hlídá, aby vše fungovalo a dobře vypadalo na počítači i v mobilu a aby web zvládl používat každý.', skills: ['E-shopy na Shoptetu', 'Doplňky pro Shoptet', 'Mobilní verze', 'Přístupnost'] },
    ],
  },
  process: {
    n: '05',
    kicker: 'Postup',
    title: 'Jak to *probíhá.*',
    getsLabel: 'Dostanete',
    steps: [
      { title: 'Poptávka a hovor', text: 'Napíšete, co potřebujete. Ozveme se, probereme cíl, rozsah a termín a pošleme odhad ceny.', gets: ['Odhad ceny a termínu', 'Jasně popsaný rozsah práce'] },
      { title: 'Návrh', text: 'Připravíme návrh celého webu: co se v které části stránky děje, barvy, písma a texty. Nic se nestaví bez vašeho souhlasu.', gets: ['Návrh všech částí webu', 'Barvy, písma a texty ke schválení'] },
      { title: 'Stavba', text: 'Stavíme část po části. Každou zkontrolujeme na rychlost a na mobilu, než jdeme dál.', gets: ['Průběžné ukázky na testovací adrese', 'Kontrola rychlosti a mobilu u každé části'] },
      { title: 'Spuštění a péče', text: 'Nasadíme web na hosting, připojíme doménu a předáme vše potřebné. Úpravy a rozšíření řešíme i potom.', gets: ['Web na vaší doméně', 'Předané přístupy a stručný návod'] },
    ],
  },
  contact: {
    n: '06',
    kicker: 'Kontakt',
    title: 'Máte projekt? *Napište nám.*',
    // „do dvou pracovních dnů“: slib Tonyho, 12/2026
    lead: 'Popište, co potřebujete. Odpovíme do dvou pracovních dnů.',
    points: ['Odhad ceny a termínu zdarma', 'Píšete přímo těm, kdo web staví', 'Česky i anglicky'],
    form: {
      name: 'Jméno',
      email: 'E-mail',
      phone: 'Telefon (nepovinné)',
      service: 'O co máte zájem',
      // typy projektu = služby (CLAUDE.md „Právní minimum“) + jiné
      services: [
        { title: 'Web na míru', text: 'Prezentace firmy, služby nebo produktu' },
        { title: 'Shoptet a Shopify', text: 'Doplněk, úprava šablony, převod' },
        { title: 'Automatizace a napojení', text: 'Propojení služeb, bot, aplikace' },
        { title: '3D konfigurátor produktu', text: 'Produkt na míru ve 3D s cenou' },
        { title: 'Jiné', text: 'Popište to ve zprávě' },
      ],
      when: 'Kdy chcete začít',
      whens: ['Co nejdřív', 'Do měsíce', 'Zatím zjišťuji'],
      message: 'Zpráva',
      messageHint: 'Pár vět o firmě a o tom, co má web, e-shop nebo konfigurátor umět.',
      submit: 'Odeslat poptávku',
      // formulář zatím není napojený (BRIEF §6); po napojení zprávu změnit
      notConnected: 'Formulář zatím neodesílá, napojíme ho brzy. Děkujeme za trpělivost.',
      // zpracování osobních údajů (CLAUDE.md „Právní minimum“, znění Tony 2026-12-08); bez checkboxu newsletteru
      privacy: 'Údaje z formuláře zpracujeme jen proto, abychom mohli odpovědět na vaši poptávku (jednání o smlouvě), a uchováme je [DOPLNIT: doba uložení]. Správci jsou Antonín Pecka a Šimon Hrdý (údaje v patičce). Kdykoli můžete požádat o přístup k údajům, jejich opravu nebo výmaz, případně podat stížnost u ÚOOÚ.',
    },
    emailLabel: 'E-mail',
    phoneLabel: 'Telefon',
    ...contact,
  },
  footer: {
    claim: 'Weby, e-shopy, automatizace a 3D konfigurátory.',
    // znění podle CLAUDE.md „Právní minimum webu“
    legalIntro: 'ROMP Solutions je společná značka dvou podnikatelů:',
    icoLabel: 'IČO',
    placeLabel: 'místo podnikání',
    owners,
    rights: 'ROMP Solutions',
  },
};

export type Content = typeof cs;

const en: Content = {
  lang: 'en',
  path: '/en/',
  name: 'ROMP Solutions',
  title: 'ROMP Solutions – custom websites, Shoptet & Shopify add-ons, integrations',
  description: 'Custom animated websites, Shoptet and Shopify add-ons and theme work, automation and integrations, and 3D product configurators. In Czech and English.',
  langSwitch: { href: '/', label: 'CZ', description: 'switch to Czech', lang: 'cs' },
  calmLabel: 'Reduce motion',
  nav: [
    { label: 'Services', href: '#sluzby' },
    { label: 'Projects', href: '#projekty' },
    { label: 'Process', href: '#postup' },
  ],
  cta: { label: 'Get a quote', href: '#kontakt' },
  logoAlt: 'ROMP Solutions – home',
  hero: {
    title: ['Websites,|stores', 'and integrations|*made to fit.*'],
    lead: 'Websites people remember, add-ons for Shoptet and Shopify stores and connected systems that save you manual work.',
    scrollHint: 'Scroll',
  },
  services: {
    n: '01',
    kicker: 'Services',
    title: 'Four things *we do well.*',
    items: [
      {
        n: '01',
        title: 'Custom websites',
        text: 'A website that tells the story of your company or product and comes alive as visitors scroll. We also build interactive 3D, like the logo at the top of this page.',
        forWho: 'For companies and freelancers who want a website people remember and that leads to an enquiry.',
        list: ['Animation as you scroll and 3D elements', 'Structure and copy prepared with you', 'Fast loading on mobile too, checked before launch', 'Czech and English, hosting and domain'],
      },
      {
        n: '02',
        title: 'Shoptet & Shopify add-ons and changes',
        text: 'For over two years we have built Shoptet add-ons. We adapt Shoptet and Shopify themes, move stores to Shopify and connect them to stock and carriers.',
        forWho: 'For online stores whose theme is missing a feature, a look or a connection to another system.',
        list: ['Custom add-ons', 'Shoptet and Shopify theme changes', 'Moving your store to Shopify', 'Connections to stock and carriers'],
      },
      {
        n: '03',
        title: 'Automation and integrations',
        text: 'We connect your website or store to the services you use and build bots or apps with a server side. When something is done by hand over and over, we look for a way to automate it.',
        forWho: 'For companies that want their website and store connected to other services, or less repetitive work.',
        list: ['Discord bot for MADMONQ (still maintained by us)', 'Connecting your website or store to other services', 'Mobile apps including the server side (for Blendlens)'],
      },
      {
        n: '04',
        title: '3D product configurators',
        text: 'Customers set the size, materials and extras on your website, see the product in 3D and know the price straight away. You get an enquiry with a finished specification instead of five emails back and forth. Works on Shoptet, Shopify, WordPress or your own website.',
        forWho: 'For: garden sheds, saunas, tiny houses, fences and gates, carports, made-to-order furniture on Shopify.',
        list: [],
        demo: configuratorDemo,
      },
    ],
  },
  showcase: {
    n: '02',
    kicker: 'Demo',
    title: 'This website *is the demo.*',
    lead: 'We don’t just claim we build fast websites with motion. You are scrolling one right now.',
    happenedTitle: 'What just happened',
    happened: [
      'You saw the text before the logo. The logo animation loaded afterwards, in the background, so it didn’t hold the page up.',
      'The animations follow how you scroll, not a timer. Stop scrolling and they stop too.',
      'All content stays without the animation. Try it yourself:',
    ],
    toggle: { off: 'Turn animation off', on: 'Turn animation on', system: 'Animation is off in your system settings' },
    metricsTitle: 'Measured on this website',
    metricsSource: 'Measured on mobile on 9 Dec 2026 with Google Lighthouse (median of 3 runs), downloaded data and layout shift over a full scroll.',
    metrics: [
      { value: '99', unit: '/100', label: 'points for speed on mobile as measured by Google. People don’t leave a fast website before it loads. Accessibility and search engine score are 100/100 too.' },
      { value: '0.8', unit: 'MB', label: 'downloaded on mobile for the whole website, down to the footer. Less than one phone photo.' },
      { value: '0', unit: '', label: 'content jumps while scrolling the whole page. Nothing moves away under your finger.' },
    ],
  },
  projects: {
    n: '03',
    kicker: 'Work',
    title: 'What we have *worked on.*',
    lead: 'Websites, online stores, apps and bots. Hover a preview to scroll through the whole site, click to open it.',
    visit: 'Open website',
    botOnline: 'Online',
    botApp: 'APP',
    botName: 'MadmonqGuard 2.0',
    items: [
      { name: 'Restaurace U Sladovny', kind: 'scroll', url: 'https://www.usladovnychrudim.cz/', domain: 'usladovnychrudim.cz', shot: 'sladovna', tags: ['Daily menu', 'Food menu'], text: 'Website of a restaurant in Chrudim where the daily menu and the regular menu are updated in one place.' },
      { name: 'Pan Kravata', kind: 'scroll', url: 'https://pankravata.cz', domain: 'pankravata.cz', shot: 'pankravata', tags: ['Photo and video gallery', 'Show booking'], text: 'A colourful website for a children’s magician and entertainer: shows, photo and video galleries and booking.' },
      { name: 'Magician Martin Kellman', kind: 'scroll', url: 'https://vaskouzelnik.cz', domain: 'vaskouzelnik.cz', shot: 'kellman', tags: ['Shows for every event', 'Photos and videos', 'Reviews'], text: 'Website of a magician and host: shows for corporate events, weddings and kids’ parties, photos, videos and reviews.' },
      { name: 'MADMONQ', kind: 'bot', url: 'https://madmonq.com', domain: 'madmonq.com', tags: ['Discord', 'Automation'], text: 'A Discord bot that guards and automates the MADMONQ brand community, still maintained by us.' },
      { name: 'Blendscan', kind: 'app', url: 'https://blendlens.com', domain: 'blendlens.com', tags: ['Mobile app', 'Cloud server side'], text: 'Android app for the augmented reality studio Blendlens, including the server side.' },
    ],
  },
  team: {
    n: '04',
    kicker: 'Team',
    title: 'Two people, *no middleman.*',
    lead: 'No salesperson or account manager in between. You talk directly to the people who design and build your website.',
    people: [
      { name: 'Antonín Pecka', photo: 'antonin', role: 'Animated websites, web apps and 3D configurators', text: 'Designs and builds websites that come alive as you scroll, web apps and 3D product configurators. Takes care of the whole journey from the first draft to launch.', skills: ['Animated websites', 'Custom web apps', '3D on the web', '3D product configurators'] },
      { name: 'Šimon Hrdý', photo: 'simon', role: 'Shoptet stores and add-ons, mobile and accessibility', text: 'Builds online stores and add-ons for Shoptet. Makes sure everything works and looks right on desktop and mobile, and that anyone can use the website.', skills: ['Stores on Shoptet', 'Shoptet add-ons', 'Mobile versions', 'Accessibility'] },
    ],
  },
  process: {
    n: '05',
    kicker: 'Process',
    title: 'How it *works.*',
    getsLabel: 'You get',
    steps: [
      { title: 'Enquiry and call', text: 'Tell us what you need. We get back to you, talk through goals, scope and timing, and send a price estimate.', gets: ['Price and timing estimate', 'A clearly described scope'] },
      { title: 'Design', text: 'We prepare a design of the whole website: what happens in each part of the page, colours, fonts and copy. Nothing gets built without your approval.', gets: ['A design of every part of the site', 'Colours, fonts and copy to approve'] },
      { title: 'Build', text: 'We build part by part. Each one is checked for speed and on mobile before we move on.', gets: ['Ongoing previews on a test address', 'Speed and mobile check for every part'] },
      { title: 'Launch and care', text: 'We deploy the site, connect your domain and hand over everything you need. Changes and extensions are welcome afterwards too.', gets: ['The website on your domain', 'Handed-over access and a short guide'] },
    ],
  },
  contact: {
    n: '06',
    kicker: 'Contact',
    title: 'Got a project? *Write to us.*',
    lead: 'Describe what you need. We reply within two working days.',
    points: ['Free price and timing estimate', 'You talk directly to the people who build it', 'Czech or English'],
    form: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      service: 'What are you interested in',
      services: [
        { title: 'Custom website', text: 'Company, service or product presentation' },
        { title: 'Shoptet and Shopify', text: 'Add-on, theme change, migration' },
        { title: 'Automation and integrations', text: 'Connected services, bot, app' },
        { title: '3D product configurator', text: 'Made-to-order product in 3D with a price' },
        { title: 'Other', text: 'Describe it in your message' },
      ],
      when: 'When do you want to start',
      whens: ['As soon as possible', 'Within a month', 'Just exploring'],
      message: 'Message',
      messageHint: 'A few sentences about your company and what the website, store or configurator should do.',
      submit: 'Send enquiry',
      notConnected: 'The form is not sending yet, we will connect it soon. Thank you for your patience.',
      privacy: 'We process the details from this form only to reply to your enquiry (steps prior to a contract) and keep them for [DOPLNIT: retention period]. The controllers are Antonín Pecka and Šimon Hrdý (details in the footer). You can ask for access to your data, its correction or erasure at any time, or lodge a complaint with the Czech data protection authority (ÚOOÚ).',
    },
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    ...contact,
  },
  footer: {
    claim: 'Websites, online stores, automation and 3D configurators.',
    legalIntro: 'ROMP Solutions is a joint brand of two sole traders:',
    icoLabel: 'Company ID (IČO)',
    placeLabel: 'place of business',
    owners,
    rights: 'ROMP Solutions',
  },
};

export const content: Record<Lang, Content> = { cs, en };
