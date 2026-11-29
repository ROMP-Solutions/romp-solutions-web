/**
 * Obsah webu ROMP Solutions (CLAUDE.md: obsah jen v src/data/*.ts, nikdy natvrdo v komponentách).
 *
 * TODO text: všechny texty jsou PRACOVNÍ (napsal agent z CV webů apecka.com a simonhrdy.com, 2026-11-29).
 * Finální texty dodá Tony. U projektů se neuvádí, kdo co dělal (přání Tonyho 2026-11-29).
 * Kontakty (e-mail, telefon) zatím chybí → na stránce se nezobrazí (žádné zástupné kontakty).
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

/**
 * Projekty z CV webů obou majitelů.
 * kind: 'scroll' = celostránkový screenshot, který se v rámečku posouvá (hover / fokus, na dotyku se scrollem);
 *       'still' = statický náhled; 'bot' = karta Discord bota; 'row' = řádek bez obrázku.
 * shot: soubor v src/assets/projects/ (celostránkové screenshoty živých webů, pořídil agent 2026-11-29).
 */
type Project = {
  name: string;
  kind: 'scroll' | 'still' | 'bot' | 'row';
  url?: string;
  domain?: string;
  shot?: 'apecka' | 'kellman' | 'pankravata' | 'sladovna';
  /** štítky = co web / projekt umí pro zákazníka, ne technologie (feedback 2026-11-29: „působí to pro vývojáře“) */
  tags: string[];
  text: string;
};

const cs = {
  lang: 'cs' as Lang,
  path: '/',
  name: 'ROMP Solutions',
  title: 'ROMP Solutions – weby na míru, doplňky pro Shoptet a Shopify, integrace',
  description: 'Prezentační weby s animacemi na míru, doplňky pro Shoptet a Shopify, integrace a automatizace. Rychlé, změřené, v češtině i angličtině.',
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
    title: 'Tři věci, které *děláme dobře.*',
    items: [
      {
        n: '01',
        title: 'Weby na míru',
        text: 'Prezentační web, který vypráví příběh firmy, služby nebo produktu a ožívá, jak návštěvník posouvá stránku. Návrh, texty s vámi, animace i spuštění.',
        forWho: 'Pro firmy a živnostníky, kteří chtějí web, který si lidé zapamatují a který vede k poptávce.',
        list: ['Animace při posouvání stránky a 3D prvky', 'Struktura a texty webu připravené s vámi', 'Rychlé načtení i na mobilu, ověřené před spuštěním', 'Čeština a angličtina, hosting i doména'],
      },
      {
        n: '02',
        title: 'Doplňky pro Shoptet a Shopify',
        text: 'Přes dva roky vyvíjíme doplňky pro Shoptet a stavíme celé e-shopy. Na Shopify upravujeme témata a napojujeme externí služby.',
        forWho: 'Pro e-shopy, kterým v šabloně chybí funkce, vzhled nebo napojení na další systém.',
        list: ['Doplňky a úpravy šablon na míru', 'Shopify témata a jejich úpravy', 'Napojení na sklad, dopravce a další systémy', 'Celý e-shop od založení po spuštění'],
      },
      {
        n: '03',
        title: 'Integrace, automatizace a IT',
        text: 'Propojíme, co vaše firma používá: web, e-shop, Discord nebo vlastní aplikaci. Když se něco dělá ručně a pořád dokola, hledáme, jak to zautomatizovat.',
        forWho: 'Pro firmy, které potřebují propojit systémy, aplikaci na míru nebo zbavit lidi opakované práce.',
        // doklady z portfolia: MADMONQ (Discord bot), Blendscan (Android + Azure), CV obou majitelů (API, React)
        list: ['Discord boti (pro MADMONQ ho udržujeme dodnes)', 'Napojení webu nebo e-shopu na další služby, které používáte', 'Mobilní aplikace včetně serverové části (pro Blendlens)', 'Webové aplikace na míru a konzultace před začátkem'],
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
    // zdroj: screens/localhost/gate.md 2026-11-29 20:53 (CZ i EN 100 · 100 · 100 · 100; 827 KB po scrollu; CLS 0) – horší z obou stránek
    metricsSource: 'Měřeno 29. 11. 2026 na mobilu nástrojem Google Lighthouse (medián 3 měření), stažená data a posun obsahu při projetí celé stránky.',
    metrics: [
      { value: '100', unit: '/100', label: 'bodů za rychlost na mobilu podle měření Googlu. Rychlý web lidé nezavřou dřív, než se načte. Přístupnost i hodnocení pro vyhledávače taky 100/100.' },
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
      { name: 'apecka.com', kind: 'scroll', url: 'https://apecka.com', domain: 'apecka.com', shot: 'apecka', tags: ['Animace při posouvání', '3D objekt', 'Rychlý i na mobilu'], text: 'Osobní web, kde návštěvníka celou stránkou provází 3D objekt, který se mění, jak posouvá. Mobil celý web stáhne za 0,26 MB.' },
      { name: 'Kouzelník Martin Kellman', kind: 'scroll', url: 'https://vaskouzelnik.cz', domain: 'vaskouzelnik.cz', shot: 'kellman', tags: ['Programy pro každou akci', 'Fotky a videa', 'Reference'], text: 'Web kouzelníka a moderátora: programy pro firemní akce, svatby i dětské oslavy, fotky, videa a reference.' },
      { name: 'Pan Kravata', kind: 'scroll', url: 'https://pankravata.cz', domain: 'pankravata.cz', shot: 'pankravata', tags: ['Galerie fotek a videí', 'Objednání vystoupení'], text: 'Barevný web dětského kouzelníka a baviče: programy, galerie fotek a videí a objednání vystoupení.' },
      { name: 'Restaurace U Sladovny', kind: 'scroll', url: 'https://www.usladovnychrudim.cz/', domain: 'usladovnychrudim.cz', shot: 'sladovna', tags: ['Polední menu', 'Jídelní lístek'], text: 'Web restaurace v Chrudimi, kde se polední menu i jídelní lístek mění na jednom místě.' },
      { name: 'MADMONQ', kind: 'bot', url: 'https://madmonq.com', domain: 'madmonq.com', tags: ['Discord', 'Automatizace'], text: 'Discord bot, který hlídá a automatizuje komunitu značky MADMONQ a který udržujeme dodnes.' },
      { name: 'Blendscan', kind: 'row', url: 'https://blendlens.com', domain: 'blendlens.com', tags: ['Mobilní aplikace', 'Serverová část v cloudu'], text: 'Aplikace pro Android pro studio rozšířené reality Blendlens, včetně serverové části.' },
      // MCDM (studentská platforma na GitHubu) vyřazena 2026-11-29: pro zákazníka slabá reference
    ] as Project[],
  },
  team: {
    n: '04',
    kicker: 'Tým',
    title: 'Dva lidé, *žádný prostředník.*',
    lead: 'Nejste číslo v agentuře. Píšete přímo těm, kdo váš web navrhují a staví.',
    people: [
      { name: 'Antonín Pecka', photo: 'antonin' as const, role: 'Weby s animacemi a webové aplikace', text: 'Navrhuje a staví weby, které ožívají při posouvání, i webové aplikace na míru. Postará se o celou cestu od prvního návrhu po spuštění.', skills: ['Prezentační weby s animacemi', '3D na webu', 'Webové aplikace na míru', 'Napojení na další služby'], links: [{ label: 'apecka.com', href: 'https://apecka.com' }] },
      { name: 'Šimon Hrdý', photo: 'simon' as const, role: 'E-shopy a doplňky pro Shoptet', text: 'Staví e-shopy a doplňky pro Shoptet, weby i webové aplikace. Hlídá, aby vše fungovalo a dobře vypadalo na počítači i v mobilu, do posledního pixelu.', skills: ['E-shopy na Shoptetu', 'Doplňky pro Shoptet', 'Weby a webové aplikace', 'Mobilní verze a přístupnost'], links: [{ label: 'simonhrdy.com', href: 'https://simonhrdy.com' }] },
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
    lead: 'Popište, co potřebujete. Odpovíme do dvou pracovních dnů.',
    points: ['Odhad ceny a termínu zdarma', 'Píšete přímo těm, kdo web staví', 'Česky i anglicky'],
    form: {
      name: 'Jméno',
      email: 'E-mail',
      phone: 'Telefon (nepovinné)',
      service: 'O co máte zájem',
      services: [
        { title: 'Web na míru', text: 'Prezentace firmy nebo služby' },
        { title: 'Shoptet / Shopify', text: 'Doplněk nebo úprava' },
        { title: 'IT / jiné', text: 'Aplikace, bot, automatizace' },
      ],
      when: 'Kdy chcete začít',
      whens: ['Co nejdřív', 'Do měsíce', 'Zatím zjišťuji'],
      message: 'Zpráva',
      messageHint: 'Pár vět o firmě a o tom, co má web nebo doplněk umět.',
      submit: 'Odeslat poptávku',
      // formulář zatím není napojený (BRIEF §6); po napojení zprávu změnit
      notConnected: 'Formulář zatím neodesílá, napojíme ho brzy. Děkujeme za trpělivost.',
    },
    emailLabel: 'E-mail',
    phoneLabel: 'Telefon',
    ...contact,
  },
  footer: {
    claim: 'Weby, doplňky pro e-shopy a integrace.',
    rights: 'ROMP Solutions',
  },
};

export type Content = typeof cs;

const en: Content = {
  lang: 'en',
  path: '/en/',
  name: 'ROMP Solutions',
  title: 'ROMP Solutions – custom websites, Shoptet & Shopify add-ons, integrations',
  description: 'Custom animated presentation websites, Shoptet and Shopify add-ons, integrations and automation. Fast, measured, in Czech and English.',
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
    title: 'Three things *we do well.*',
    items: [
      {
        n: '01',
        title: 'Custom websites',
        text: 'A presentation website that tells the story of your company, service or product and comes alive as visitors scroll. Design, copy together with you, animation and launch.',
        forWho: 'For companies and freelancers who want a website people remember and that leads to an enquiry.',
        list: ['Animation as you scroll and 3D elements', 'Structure and copy prepared with you', 'Fast loading on mobile too, checked before launch', 'Czech and English, hosting and domain'],
      },
      {
        n: '02',
        title: 'Shoptet & Shopify add-ons',
        text: 'For over two years we have built Shoptet add-ons and complete stores. On Shopify we adapt themes and connect external services.',
        forWho: 'For online stores whose theme is missing a feature, a look or a connection to another system.',
        list: ['Custom add-ons and theme edits', 'Shopify themes and changes', 'Integrations with stock, carriers and other systems', 'A complete store from setup to launch'],
      },
      {
        n: '03',
        title: 'Integrations, automation and IT',
        text: 'We connect what your company uses: website, online store, Discord or your own app. When something is done by hand over and over, we look for a way to automate it.',
        forWho: 'For companies that need connected systems, a custom app or less repetitive work.',
        list: ['Discord bots (we still maintain the one for MADMONQ)', 'Connecting your website or store to the other services you use', 'Mobile apps including the server side (for Blendlens)', 'Custom web apps and consultation before we start'],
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
    metricsSource: 'Measured on mobile on 29 Nov 2026 with Google Lighthouse (median of 3 runs), downloaded data and layout shift over a full scroll.',
    metrics: [
      { value: '100', unit: '/100', label: 'points for speed on mobile as measured by Google. People don’t leave a fast website before it loads. Accessibility and search engine score are 100/100 too.' },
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
      { name: 'apecka.com', kind: 'scroll', url: 'https://apecka.com', domain: 'apecka.com', shot: 'apecka', tags: ['Animation as you scroll', '3D object', 'Fast on mobile'], text: 'A personal website where a 3D object guides visitors through the page and changes as they scroll. A phone downloads the whole site in 0.26 MB.' },
      { name: 'Magician Martin Kellman', kind: 'scroll', url: 'https://vaskouzelnik.cz', domain: 'vaskouzelnik.cz', shot: 'kellman', tags: ['Shows for every event', 'Photos and videos', 'Reviews'], text: 'Website of a magician and host: shows for corporate events, weddings and kids’ parties, photos, videos and reviews.' },
      { name: 'Pan Kravata', kind: 'scroll', url: 'https://pankravata.cz', domain: 'pankravata.cz', shot: 'pankravata', tags: ['Photo and video gallery', 'Show booking'], text: 'A colourful website for a children’s magician and entertainer: shows, photo and video galleries and booking.' },
      { name: 'Restaurace U Sladovny', kind: 'scroll', url: 'https://www.usladovnychrudim.cz/', domain: 'usladovnychrudim.cz', shot: 'sladovna', tags: ['Daily menu', 'Food menu'], text: 'Website of a restaurant in Chrudim where the daily menu and the regular menu are updated in one place.' },
      { name: 'MADMONQ', kind: 'bot', url: 'https://madmonq.com', domain: 'madmonq.com', tags: ['Discord', 'Automation'], text: 'A Discord bot that guards and automates the MADMONQ brand community, still maintained by us.' },
      { name: 'Blendscan', kind: 'row', url: 'https://blendlens.com', domain: 'blendlens.com', tags: ['Mobile app', 'Cloud server side'], text: 'Android app for the augmented reality studio Blendlens, including the server side.' },
    ],
  },
  team: {
    n: '04',
    kicker: 'Team',
    title: 'Two people, *no middleman.*',
    lead: 'You are not a ticket number at an agency. You talk directly to the people who design and build your website.',
    people: [
      { name: 'Antonín Pecka', photo: 'antonin', role: 'Animated websites and web apps', text: 'Designs and builds websites that come alive as you scroll, and custom web apps. Takes care of the whole journey from the first draft to launch.', skills: ['Animated presentation websites', '3D on the web', 'Custom web apps', 'Connecting other services'], links: [{ label: 'apecka.com', href: 'https://apecka.com' }] },
      { name: 'Šimon Hrdý', photo: 'simon', role: 'Online stores and Shoptet add-ons', text: 'Builds online stores and add-ons for Shoptet, websites and web apps. Makes sure everything works and looks right on desktop and mobile, down to the last pixel.', skills: ['Stores on Shoptet', 'Shoptet add-ons', 'Websites and web apps', 'Mobile and accessibility'], links: [{ label: 'simonhrdy.com', href: 'https://simonhrdy.com' }] },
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
        { title: 'Custom website', text: 'Company or service presentation' },
        { title: 'Shoptet / Shopify', text: 'An add-on or a change' },
        { title: 'IT / other', text: 'App, bot, automation' },
      ],
      when: 'When do you want to start',
      whens: ['As soon as possible', 'Within a month', 'Just exploring'],
      message: 'Message',
      messageHint: 'A few sentences about your company and what the website or add-on should do.',
      submit: 'Send enquiry',
      notConnected: 'The form is not sending yet, we will connect it soon. Thank you for your patience.',
    },
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    ...contact,
  },
  footer: {
    claim: 'Websites, e-shop add-ons and integrations.',
    rights: 'ROMP Solutions',
  },
};

export const content: Record<Lang, Content> = { cs, en };
