/**
 * Obsah webu ROMP Solutions (CLAUDE.md: obsah jen v src/data/*.ts, nikdy natvrdo v komponentách).
 *
 * TODO text: všechny texty jsou PRACOVNÍ (napsal agent z CV webů apecka.com a simonhrdy.com, 2026-11-29).
 * Finální texty dodá Tony. U projektů se neuvádí, kdo co dělal (přání Tonyho 2026-11-29).
 * Kontakty (e-mail, telefon) zatím chybí → na stránce se nezobrazí (žádné zástupné kontakty).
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
  stack: string[];
  text: string;
};

const cs = {
  lang: 'cs' as Lang,
  path: '/',
  name: 'ROMP Solutions',
  title: 'ROMP Solutions – scroll weby na míru a doplňky pro Shoptet a Shopify',
  description: 'Prezentační weby řízené scrollem, doplňky pro Shoptet a Shopify a IT pro malé firmy a živnostníky. Rychlé, změřené, v češtině i angličtině.',
  langSwitch: { href: '/en/', label: 'EN', description: 'přepnout do angličtiny', lang: 'en' },
  calmLabel: 'Klidný režim',
  nav: [
    { label: 'Služby', href: '#sluzby' },
    { label: 'Projekty', href: '#projekty' },
    { label: 'Postup', href: '#postup' },
  ],
  cta: { label: 'Poptat web', href: '#kontakt' },
  logoAlt: 'ROMP Solutions – úvod',
  hero: {
    /** dvě části nadpisu po stranách loga (desktop), na mobilu pod logem */
    title: ['Weby, které', 'vyprávějí *scrollem.*'],
    lead: 'Scroll weby, doplňky pro Shoptet a Shopify a IT pro malé firmy.',
  },
  manifest: {
    n: '01',
    kicker: 'Integrace',
    title: 'Propojíme, *co potřebujete.*',
    // TODO text; tvrzení jen z projektů v portfoliu a z CV obou majitelů (důkazy níž)
    text: 'Discord boti, doplňky pro Shoptet, napojení na Shopify i aplikace s vlastním backendem. Když se ve firmě něco dělá ručně a pořád dokola, hledáme, jak to zautomatizovat.',
    proofsTitle: 'Už jsme propojili',
    proofs: [
      { title: 'Discord bot', text: 'Hlídá a automatizuje komunitu značky MADMONQ. Udržujeme ho dodnes.', ref: 'MADMONQ' },
      { title: 'Shoptet a Shopify', text: 'Doplňky, úpravy šablon a napojení e-shopů na externí služby.', ref: 'E-shopy' },
      { title: 'Aplikace s backendem', text: 'Android aplikace pro AR studio Blendlens, backend běží v Azure.', ref: 'Blendscan' },
      { title: 'Web napojený na data', text: 'Jídelní a polední lístek restaurace se ukazuje rovnou na webu.', ref: 'U Sladovny' },
    ],
  },
  services: {
    n: '02',
    kicker: 'Služby',
    title: 'Tři věci, které *děláme dobře.*',
    items: [
      {
        n: '01',
        title: 'Scroll weby na míru',
        text: 'Prezentační web, který vypráví příběh firmy, služby nebo produktu. Návrh, texty s vámi, animace a nasazení.',
        forWho: 'Pro firmy a živnostníky, kteří chtějí web, který si lidé zapamatují a který vede k poptávce.',
        list: ['Animace řízené scrollem a 3D prvky', 'Struktura a texty webu připravené s vámi', 'Rychlost a přístupnost změřená před spuštěním', 'Čeština a angličtina, hosting i doména'],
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
        title: 'IT a další služby',
        text: 'Webové aplikace v Reactu a TypeScriptu, mobilní aplikace, Discord boti a automatizace, které ušetří ruční práci.',
        forWho: 'Pro firmy, které potřebují aplikaci na míru, propojit systémy nebo zbavit lidi opakované práce.',
        list: ['Webové aplikace a napojení na API', 'Android a Flutter aplikace', 'Automatizace, reporty a boti', 'Konzultace a odhad před začátkem'],
      },
    ],
  },
  showcase: {
    n: '03',
    kicker: 'Ukázka',
    title: 'Tenhle web *je ukázka.*',
    lead: 'Netvrdíme, že umíme rychlé weby s animacemi. Právě jeden scrollujete.',
    happenedTitle: 'Co se právě stalo',
    happened: [
      'Text jste viděli dřív než logo. 3D scéna se načetla až potom a běží mimo hlavní vlákno prohlížeče, takže stránku nebrzdí.',
      'Animace v sekcích se řídí vaším scrollem, ne časovačem. Zastavíte se a zastaví se i ona.',
      'Obsah zůstane celý i bez animací. Vyzkoušejte si to:',
    ],
    toggle: { off: 'Vypnout animace', on: 'Zapnout animace', system: 'Animace máte vypnuté v systému' },
    // čísla z brány tohoto webu (npm run gate, screens/localhost/gate.md); aktualizovat po každém měření, jen ověřená
    metricsTitle: 'Naměřeno na tomto webu',
    // zdroj: screens/localhost/gate.md 2026-11-29 (CZ 99 · 100 · 100 · 100, EN 100 · …; 826 KB po scrollu; CLS 0) – horší z obou stránek
    metricsSource: 'Měřeno 29. 11. 2026 na mobilu: Google Lighthouse 13.6 (medián 3 měření), stažená data a posun obsahu při projetí celé stránky.',
    metrics: [
      { value: '99', unit: '/100', label: 'výkon v Google Lighthouse na mobilu. Přístupnost, osvědčené postupy i SEO 100/100.' },
      { value: '0,8', unit: 'MB', label: 'stáhne mobil za celý web až po patičku. Méně než jedna fotka z telefonu.' },
      { value: '0', unit: '', label: 'poskočení obsahu při scrollu celou stránkou. Nic vám neuteče pod prstem.' },
    ],
  },
  projects: {
    n: '04',
    kicker: 'Reference',
    title: 'Na čem jsme *pracovali.*',
    lead: 'Weby, e-shopy, aplikace i boti. Najeďte na náhled a projeďte si celý web, kliknutím ho otevřete.',
    visit: 'Otevřít web',
    botOnline: 'Online',
    botApp: 'APP',
    botName: 'MadmonqGuard 2.0',
    items: [
      { name: 'apecka.com', kind: 'scroll', url: 'https://apecka.com', domain: 'apecka.com', shot: 'apecka', stack: ['Astro', 'GSAP', 'three.js'], text: 'Osobní web řízený scrollem s 3D objektem, který provází celou stránkou. Na mobilu 0,26 MB po celém scrollu.' },
      { name: 'Kouzelník Martin Kellman', kind: 'scroll', url: 'https://vaskouzelnik.cz', domain: 'vaskouzelnik.cz', shot: 'kellman', stack: ['Laravel'], text: 'Web kouzelníka a moderátora: programy pro firemní akce, svatby i dětské oslavy, fotky, videa a reference.' },
      { name: 'Pan Kravata', kind: 'scroll', url: 'https://pankravata.cz', domain: 'pankravata.cz', shot: 'pankravata', stack: ['Laravel'], text: 'Barevný web dětského kouzelníka a baviče: programy, galerie fotek a videí a objednání vystoupení.' },
      { name: 'Restaurace U Sladovny', kind: 'scroll', url: 'https://www.usladovnychrudim.cz/', domain: 'usladovnychrudim.cz', shot: 'sladovna', stack: ['Symfony', 'Twig'], text: 'Web restaurace v Chrudimi napojený na jídelní a polední lístek.' },
      { name: 'MADMONQ', kind: 'bot', url: 'https://madmonq.com', domain: 'madmonq.com', stack: ['Discord', 'JavaScript'], text: 'Discord bot, který hlídá a automatizuje komunitu značky MADMONQ a který udržujeme dodnes.' },
      { name: 'Blendscan', kind: 'row', url: 'https://blendlens.com', domain: 'blendlens.com', stack: ['Kotlin', 'Jetpack Compose', 'Azure'], text: 'Android aplikace pro AR studio Blendlens s backendem v Azure.' },
      { name: 'MCDM', kind: 'row', url: 'https://github.com/Rountman/mcdm-edu-platform', domain: 'GitHub', stack: ['React', 'Python'], text: 'Vzdělávací platforma pro vícekriteriální rozhodování.' },
    ] as Project[],
  },
  team: {
    n: '05',
    kicker: 'Tým',
    title: 'Dva vývojáři, *jedna firma.*',
    lead: 'Žádný prostředník mezi vámi a kódem. Píšete přímo těm, kdo web staví.',
    people: [
      { name: 'Antonín Pecka', photo: 'antonin' as const, role: 'Full-stack vývojář', text: 'Webové aplikace v Reactu a TypeScriptu, scroll weby a 3D. Začínal v C# a .NET, dnes staví weby od návrhu po nasazení.', skills: ['React', 'TypeScript', 'three.js', 'C# / .NET'], links: [{ label: 'apecka.com', href: 'https://apecka.com' }, { label: 'GitHub', href: 'https://github.com/Rountman' }] },
      { name: 'Šimon Hrdý', photo: 'simon' as const, role: 'Full-stack vývojář', text: 'E-shopy a doplňky pro Shoptet, React a Next.js, PHP a Symfony. Přístupná rozhraní do posledního pixelu, na webu i v mobilu.', skills: ['Shoptet', 'Next.js', 'Symfony', 'Laravel'], links: [{ label: 'simonhrdy.com', href: 'https://simonhrdy.com' }, { label: 'GitHub', href: 'https://github.com/simonhrdy' }] },
    ],
  },
  process: {
    n: '06',
    kicker: 'Postup',
    title: 'Jak to *probíhá.*',
    getsLabel: 'Dostanete',
    steps: [
      { title: 'Poptávka a hovor', text: 'Napíšete, co potřebujete. Ozveme se, probereme cíl, rozsah a termín a pošleme odhad ceny.', gets: ['Odhad ceny a termínu', 'Jasně popsaný rozsah práce'] },
      { title: 'Návrh', text: 'Připravíme storyboard: co se při scrollu děje v každé sekci, barvy, písma a texty. Nic se nestaví bez vašeho souhlasu.', gets: ['Storyboard všech sekcí', 'Barvy, písma a texty ke schválení'] },
      { title: 'Stavba', text: 'Stavíme sekci po sekci. Každá projde měřením rychlosti, přístupnosti a mobilu, než jde dál.', gets: ['Průběžné ukázky na testovací adrese', 'Čísla z měření u každé sekce'] },
      { title: 'Spuštění a péče', text: 'Nasadíme web na hosting, připojíme doménu a předáme vše potřebné. Úpravy a rozšíření řešíme i potom.', gets: ['Web na vaší doméně', 'Předané přístupy a stručný návod'] },
    ],
  },
  // pás přes stránku: co dodáváme (výčet technologií záměrně ne – nástroj vybíráme podle projektu, Tony 2026-11-29)
  tech: {
    title: 'Co dodáváme',
    work: ['Prezentační weby', 'Doplňky pro Shoptet', 'Shopify témata', 'E-shopy na klíč', 'Webové aplikace', 'Napojení na API', 'Discord boti', 'Automatizace', 'Mobilní aplikace'],
  },
  contact: {
    n: '07',
    kicker: 'Kontakt',
    title: 'Máte projekt? *Napište nám.*',
    lead: 'Popište, co potřebujete. Odpovíme do dvou pracovních dnů.',
    points: ['Odhad ceny a termínu zdarma', 'Píšete přímo vývojářům', 'Česky i anglicky'],
    form: {
      name: 'Jméno',
      email: 'E-mail',
      phone: 'Telefon (nepovinné)',
      service: 'O co máte zájem',
      services: [
        { title: 'Scroll web', text: 'Prezentace na míru' },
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
    claim: 'Scroll weby, doplňky pro e-shopy a IT.',
    rights: 'ROMP Solutions',
  },
};

export type Content = typeof cs;

const en: Content = {
  lang: 'en',
  path: '/en/',
  name: 'ROMP Solutions',
  title: 'ROMP Solutions – custom scroll websites and Shoptet & Shopify add-ons',
  description: 'Scroll-driven presentation websites, Shoptet and Shopify add-ons and IT for small businesses. Fast, measured, in Czech and English.',
  langSwitch: { href: '/', label: 'CZ', description: 'switch to Czech', lang: 'cs' },
  calmLabel: 'Calm mode',
  nav: [
    { label: 'Services', href: '#sluzby' },
    { label: 'Projects', href: '#projekty' },
    { label: 'Process', href: '#postup' },
  ],
  cta: { label: 'Get a quote', href: '#kontakt' },
  logoAlt: 'ROMP Solutions – home',
  hero: {
    title: ['Websites that', 'tell a story *as you scroll.*'],
    lead: 'Scroll websites, Shoptet and Shopify add-ons and IT for small businesses.',
  },
  manifest: {
    n: '01',
    kicker: 'Integrations',
    title: 'We connect *what you need.*',
    text: 'Discord bots, Shoptet add-ons, Shopify integrations and apps with their own backend. When something in your company is done by hand over and over, we look for a way to automate it.',
    proofsTitle: 'Already connected',
    proofs: [
      { title: 'Discord bot', text: 'Guards and automates the MADMONQ brand community. Still maintained by us.', ref: 'MADMONQ' },
      { title: 'Shoptet & Shopify', text: 'Add-ons, theme edits and connecting stores to external services.', ref: 'Online stores' },
      { title: 'App with a backend', text: 'Android app for the AR studio Blendlens, backend running on Azure.', ref: 'Blendscan' },
      { title: 'Website connected to data', text: 'The restaurant’s daily and regular menu shows right on the website.', ref: 'U Sladovny' },
    ],
  },
  services: {
    n: '02',
    kicker: 'Services',
    title: 'Three things *we do well.*',
    items: [
      {
        n: '01',
        title: 'Custom scroll websites',
        text: 'A presentation website that tells the story of your company, service or product. Design, copy together with you, animation and launch.',
        forWho: 'For companies and freelancers who want a website people remember and that leads to an enquiry.',
        list: ['Scroll-driven animation and 3D', 'Structure and copy prepared with you', 'Speed and accessibility measured before launch', 'Czech and English, hosting and domain'],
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
        title: 'IT and more',
        text: 'Web apps in React and TypeScript, mobile apps, Discord bots and automation that saves manual work.',
        forWho: 'For companies that need a custom app, connected systems or less repetitive work.',
        list: ['Web apps and API integrations', 'Android and Flutter apps', 'Automation, reports and bots', 'Consultation and estimate before we start'],
      },
    ],
  },
  showcase: {
    n: '03',
    kicker: 'Demo',
    title: 'This website *is the demo.*',
    lead: 'We don’t just claim we build fast websites with motion. You are scrolling one right now.',
    happenedTitle: 'What just happened',
    happened: [
      'You saw the text before the logo. The 3D scene loaded afterwards and runs off the browser’s main thread, so it never slows the page down.',
      'The animations in the sections follow your scroll, not a timer. Stop scrolling and they stop too.',
      'All content stays without the animation. Try it yourself:',
    ],
    toggle: { off: 'Turn animation off', on: 'Turn animation on', system: 'Animation is off in your system settings' },
    metricsTitle: 'Measured on this website',
    metricsSource: 'Measured on mobile on 29 Nov 2026: Google Lighthouse 13.6 (median of 3 runs), downloaded data and layout shift over a full scroll.',
    metrics: [
      { value: '99', unit: '/100', label: 'performance in Google Lighthouse on mobile. Accessibility, best practices and SEO 100/100.' },
      { value: '0.8', unit: 'MB', label: 'downloaded on mobile for the whole website, down to the footer. Less than one phone photo.' },
      { value: '0', unit: '', label: 'content jumps while scrolling the whole page. Nothing moves away under your finger.' },
    ],
  },
  projects: {
    n: '04',
    kicker: 'Work',
    title: 'What we have *worked on.*',
    lead: 'Websites, online stores, apps and bots. Hover a preview to scroll through the whole site, click to open it.',
    visit: 'Open website',
    botOnline: 'Online',
    botApp: 'APP',
    botName: 'MadmonqGuard 2.0',
    items: [
      { name: 'apecka.com', kind: 'scroll', url: 'https://apecka.com', domain: 'apecka.com', shot: 'apecka', stack: ['Astro', 'GSAP', 'three.js'], text: 'A scroll-driven personal website with a 3D object that travels through the page. 0.26 MB on mobile after a full scroll.' },
      { name: 'Magician Martin Kellman', kind: 'scroll', url: 'https://vaskouzelnik.cz', domain: 'vaskouzelnik.cz', shot: 'kellman', stack: ['Laravel'], text: 'Website of a magician and host: shows for corporate events, weddings and kids’ parties, photos, videos and reviews.' },
      { name: 'Pan Kravata', kind: 'scroll', url: 'https://pankravata.cz', domain: 'pankravata.cz', shot: 'pankravata', stack: ['Laravel'], text: 'A colourful website for a children’s magician and entertainer: shows, photo and video galleries and booking.' },
      { name: 'Restaurace U Sladovny', kind: 'scroll', url: 'https://www.usladovnychrudim.cz/', domain: 'usladovnychrudim.cz', shot: 'sladovna', stack: ['Symfony', 'Twig'], text: 'Website of a restaurant in Chrudim, connected to the daily and regular menu.' },
      { name: 'MADMONQ', kind: 'bot', url: 'https://madmonq.com', domain: 'madmonq.com', stack: ['Discord', 'JavaScript'], text: 'A Discord bot that guards and automates the MADMONQ brand community, still maintained by us.' },
      { name: 'Blendscan', kind: 'row', url: 'https://blendlens.com', domain: 'blendlens.com', stack: ['Kotlin', 'Jetpack Compose', 'Azure'], text: 'Android app for the AR studio Blendlens with an Azure backend.' },
      { name: 'MCDM', kind: 'row', url: 'https://github.com/Rountman/mcdm-edu-platform', domain: 'GitHub', stack: ['React', 'Python'], text: 'Educational platform for multi-criteria decision making.' },
    ],
  },
  team: {
    n: '05',
    kicker: 'Team',
    title: 'Two developers, *one company.*',
    lead: 'Nobody in between you and the code. You talk directly to the people who build it.',
    people: [
      { name: 'Antonín Pecka', photo: 'antonin', role: 'Full-stack developer', text: 'Web apps in React and TypeScript, scroll websites and 3D. Started with C# and .NET, now builds websites from design to deployment.', skills: ['React', 'TypeScript', 'three.js', 'C# / .NET'], links: [{ label: 'apecka.com', href: 'https://apecka.com' }, { label: 'GitHub', href: 'https://github.com/Rountman' }] },
      { name: 'Šimon Hrdý', photo: 'simon', role: 'Full-stack developer', text: 'Shoptet stores and add-ons, React and Next.js, PHP and Symfony. Accessible, pixel-perfect interfaces on web and mobile.', skills: ['Shoptet', 'Next.js', 'Symfony', 'Laravel'], links: [{ label: 'simonhrdy.com', href: 'https://simonhrdy.com' }, { label: 'GitHub', href: 'https://github.com/simonhrdy' }] },
    ],
  },
  process: {
    n: '06',
    kicker: 'Process',
    title: 'How it *works.*',
    getsLabel: 'You get',
    steps: [
      { title: 'Enquiry and call', text: 'Tell us what you need. We get back to you, talk through goals, scope and timing, and send a price estimate.', gets: ['Price and timing estimate', 'A clearly described scope'] },
      { title: 'Design', text: 'We prepare a storyboard: what happens in each section as you scroll, colours, fonts and copy. Nothing gets built without your approval.', gets: ['A storyboard of every section', 'Colours, fonts and copy to approve'] },
      { title: 'Build', text: 'We build section by section. Each one is measured for speed, accessibility and mobile before we move on.', gets: ['Ongoing previews on a test address', 'Measurements for every section'] },
      { title: 'Launch and care', text: 'We deploy the site, connect your domain and hand over everything you need. Changes and extensions are welcome afterwards too.', gets: ['The website on your domain', 'Handed-over access and a short guide'] },
    ],
  },
  tech: {
    title: 'What we deliver',
    work: ['Presentation websites', 'Shoptet add-ons', 'Shopify themes', 'Turnkey online stores', 'Web apps', 'API integrations', 'Discord bots', 'Automation', 'Mobile apps'],
  },
  contact: {
    n: '07',
    kicker: 'Contact',
    title: 'Got a project? *Write to us.*',
    lead: 'Describe what you need. We reply within two working days.',
    points: ['Free price and timing estimate', 'You talk directly to developers', 'Czech or English'],
    form: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      service: 'What are you interested in',
      services: [
        { title: 'Scroll website', text: 'A custom presentation' },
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
    claim: 'Scroll websites, e-shop add-ons and IT.',
    rights: 'ROMP Solutions',
  },
};

export const content: Record<Lang, Content> = { cs, en };
