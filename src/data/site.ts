/**
 * Obsah webu ROMP Solutions (CLAUDE.md: obsah jen v src/data/*.ts, nikdy natvrdo v komponentách).
 *
 * TODO text: všechny texty jsou PRACOVNÍ (napsal agent z CV webů apecka.com a simonhrdy.com, 2026-11-29).
 * Finální texty dodá Tony. Projekty a role odpovídají tomu, co je na CV webech; projekty dělané v PekneWeby s.r.o.
 * mají uvedenou spolupráci stejně jako na CV.
 * Kontakty (e-mail, telefon) zatím chybí → na stránce se nezobrazí (žádné zástupné kontakty).
 */

export type Lang = 'cs' | 'en';

const contact = {
  email: '', // TODO: e-mail firmy
  phone: '', // TODO: telefon
};

/** projekty z CV webů obou majitelů; shot = screenshot živého webu v src/assets/projects/ */
type Project = { name: string; url?: string; shot?: 'apecka' | 'chalupuj'; by: string; stack: string[]; text: string };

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
    title: 'Weby, které vyprávějí scrollem.',
    lead: 'Jsme ROMP Solutions, dva vývojáři z Česka. Stavíme prezentační weby na míru, doplňky pro e-shopy na Shoptetu a Shopify a řešíme IT pro malé firmy a živnostníky.',
    points: [
      { title: 'Scroll weby', text: 'prezentace, která se odvíjí pohybem a končí poptávkou' },
      { title: 'Shoptet a Shopify', text: 'doplňky, úpravy šablon a napojení na další služby' },
      { title: 'IT a aplikace', text: 'webové a mobilní aplikace, automatizace, API' },
    ],
  },
  manifest: {
    title: 'Proč pohyb',
    text: 'Pohyb na webu má smysl, jen když vede ke kontaktu. Každý náš web proto před spuštěním projde měřením: rychlé načtení na mobilu, text čitelný i bez JavaScriptu a klidný režim pro každého, kdo animace nechce.',
  },
  services: {
    title: 'Co děláme',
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
        text: 'Webové aplikace v Reactu a TypeScriptu, mobilní aplikace a automatizace, které ušetří ruční práci.',
        forWho: 'Pro firmy, které potřebují aplikaci na míru, propojit systémy nebo zbavit lidi opakované práce.',
        list: ['Webové aplikace a napojení na API', 'Android a Flutter aplikace', 'Automatizace, reporty a boti', 'Konzultace a odhad před začátkem'],
      },
    ],
  },
  showcase: {
    title: 'Tenhle web je ukázka.',
    text: 'Na čem právě scrollujete, to prodáváme. Logo v úvodu je 3D scéna, která se načte až po textu, aby stránka zůstala rychlá. Vpravo nahoře si můžete zapnout klidný režim: pohyb se zastaví a obsah zůstane celý.',
    // čísla z brány tohoto webu (npm run gate 2026-11-29, screens/localhost/gate.md: / Perf 99, A11y 100, 454 KB, CLS 0); aktualizovat po měření
    metricsTitle: 'Naměřeno na tomto webu',
    metrics: [
      { value: '99', label: 'Lighthouse výkon, mobil' },
      { value: '100', label: 'přístupnost' },
      { value: '0,45 MB', label: 'staženo po celém scrollu na mobilu' },
      { value: '0', label: 'posun layoutu při scrollu (CLS)' },
    ],
  },
  projects: {
    title: 'Projekty',
    lead: 'Výběr z toho, na čem jsme pracovali, sami i v týmu.',
    visit: 'Otevřít web',
    items: [
      { name: 'apecka.com', url: 'https://apecka.com', shot: 'apecka', by: 'Antonín', stack: ['Astro', 'GSAP', 'three.js'], text: 'Osobní web řízený scrollem s 3D objektem, který provází celou stránkou. Lighthouse na mobilu 93, po celém scrollu 0,26 MB.' },
      { name: 'Chalupuj.cz', url: 'https://chalupuj.cz', shot: 'chalupuj', by: 'Antonín, Šimon', stack: ['React', 'Tailwind CSS', 'Figma'], text: 'Frontend portálu pro vyhledávání a rezervaci chalup. Ve spolupráci s týmem PekneWeby s.r.o.' },
      { name: 'Restaurace U Sladovny', by: 'Šimon', stack: ['Symfony', 'Twig'], text: 'Web restaurace s napojením na jídelní lístek. Ve spolupráci s týmem PekneWeby s.r.o.' },
      { name: 'Kouzelník Martin Kellman', by: 'Šimon', stack: ['Laravel'], text: 'Webové stránky pro kouzelníka.' },
      { name: 'PanKravata', by: 'Šimon', stack: ['Laravel'], text: 'Webové stránky pro značku PanKravata.' },
      { name: 'MADMONQ', by: 'Antonín', stack: ['Shopify', 'Discord'], text: 'Úpravy Shopify tématu a automatizace komunity na Discordu, kterou stále udržujeme.' },
      { name: 'Blendscan', by: 'Antonín', stack: ['Kotlin', 'Jetpack Compose', 'Azure'], text: 'Android aplikace pro Blendlens s backendem v Azure.' },
      { name: 'MCDM', url: 'https://github.com/Rountman/mcdm-edu-platform', by: 'Antonín', stack: ['React', 'Python'], text: 'Vzdělávací platforma pro vícekriteriální rozhodování.' },
    ] as Project[],
  },
  team: {
    title: 'Kdo za tím je',
    people: [
      { name: 'Antonín Pecka', role: 'Full-stack vývojář', text: 'Webové aplikace v Reactu a TypeScriptu, scroll weby a 3D. Začínal v C# a .NET, dnes staví weby od návrhu po nasazení.', links: [{ label: 'apecka.com', href: 'https://apecka.com' }, { label: 'GitHub', href: 'https://github.com/Rountman' }] },
      { name: 'Šimon Hrdý', role: 'Full-stack vývojář', text: 'E-shopy a doplňky pro Shoptet, React a Next.js, PHP a Symfony. Přístupná rozhraní do posledního pixelu, na webu i v mobilu.', links: [{ label: 'simonhrdy.com', href: 'https://simonhrdy.com' }, { label: 'GitHub', href: 'https://github.com/simonhrdy' }] },
    ],
  },
  process: {
    title: 'Jak to probíhá',
    getsLabel: 'Dostanete',
    steps: [
      { title: 'Poptávka a hovor', text: 'Napíšete, co potřebujete. Ozveme se, probereme cíl, rozsah a termín a pošleme odhad ceny.', gets: ['Odhad ceny a termínu', 'Jasně popsaný rozsah práce'] },
      { title: 'Návrh', text: 'Připravíme storyboard: co se při scrollu děje v každé sekci, barvy, písma a texty. Nic se nestaví bez vašeho souhlasu.', gets: ['Storyboard všech sekcí', 'Barvy, písma a texty ke schválení'] },
      { title: 'Stavba', text: 'Stavíme sekci po sekci. Každá projde měřením rychlosti, přístupnosti a mobilu, než jde dál.', gets: ['Průběžné ukázky na testovací adrese', 'Čísla z měření u každé sekce'] },
      { title: 'Spuštění a péče', text: 'Nasadíme web na hosting, připojíme doménu a předáme vše potřebné. Úpravy a rozšíření řešíme i potom.', gets: ['Web na vaší doméně', 'Předané přístupy a stručný návod'] },
    ],
  },
  tech: {
    title: 'S čím pracujeme',
    items: ['Astro', 'GSAP', 'three.js', 'React', 'TypeScript', 'Next.js', 'Shoptet', 'Shopify', 'Symfony', 'Laravel', 'Kotlin', 'Flutter', 'Figma'],
    work: ['Prezentační weby', 'Doplňky pro Shoptet', 'Shopify témata', 'E-shopy na klíč', 'Webové aplikace', 'Napojení na API', 'Automatizace', 'Mobilní aplikace'],
  },
  contact: {
    title: 'Pojďme na to',
    lead: 'Napište nám, co potřebujete. Odpovíme do dvou pracovních dnů.',
    form: {
      name: 'Jméno',
      email: 'E-mail',
      phone: 'Telefon (nepovinné)',
      service: 'O co máte zájem',
      services: ['Scroll web na míru', 'Doplněk pro Shoptet / Shopify', 'IT / jiné'],
      message: 'Zpráva',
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
    title: 'Websites that tell a story as you scroll.',
    lead: 'We are ROMP Solutions, two developers from the Czech Republic. We build custom presentation websites, add-ons for Shoptet and Shopify stores, and IT for small businesses.',
    points: [
      { title: 'Scroll websites', text: 'a presentation that unfolds with motion and ends with an enquiry' },
      { title: 'Shoptet & Shopify', text: 'add-ons, theme edits and integrations' },
      { title: 'IT & apps', text: 'web and mobile apps, automation, APIs' },
    ],
  },
  manifest: {
    title: 'Why motion',
    text: 'Motion on a website only makes sense when it leads to a conversation. That is why every site we build is measured before launch: fast on mobile, readable without JavaScript, and with a calm mode for anyone who prefers no animation.',
  },
  services: {
    title: 'What we do',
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
        text: 'Web apps in React and TypeScript, mobile apps and automation that saves manual work.',
        forWho: 'For companies that need a custom app, connected systems or less repetitive work.',
        list: ['Web apps and API integrations', 'Android and Flutter apps', 'Automation, reports and bots', 'Consultation and estimate before we start'],
      },
    ],
  },
  showcase: {
    title: 'This website is the demo.',
    text: 'What you are scrolling is what we sell. The logo at the top is a 3D scene that loads only after the text, so the page stays fast. Top right, you can switch on calm mode: motion stops and all content stays.',
    metricsTitle: 'Measured on this website',
    metrics: [
      { value: '99', label: 'Lighthouse performance, mobile' },
      { value: '100', label: 'accessibility' },
      { value: '0.45 MB', label: 'downloaded after a full scroll on mobile' },
      { value: '0', label: 'layout shift while scrolling (CLS)' },
    ],
  },
  projects: {
    title: 'Projects',
    lead: 'A selection of what we have worked on, on our own and in teams.',
    visit: 'Open website',
    items: [
      { name: 'apecka.com', url: 'https://apecka.com', shot: 'apecka', by: 'Antonín', stack: ['Astro', 'GSAP', 'three.js'], text: 'A scroll-driven personal website with a 3D object that travels through the page. Lighthouse mobile 93, 0.26 MB after a full scroll.' },
      { name: 'Chalupuj.cz', url: 'https://chalupuj.cz', shot: 'chalupuj', by: 'Antonín, Šimon', stack: ['React', 'Tailwind CSS', 'Figma'], text: 'Frontend of a portal for finding and booking holiday cottages. Together with the PekneWeby s.r.o. team.' },
      { name: 'Restaurace U Sladovny', by: 'Šimon', stack: ['Symfony', 'Twig'], text: 'Restaurant website connected to the menu. Together with the PekneWeby s.r.o. team.' },
      { name: 'Magician Martin Kellman', by: 'Šimon', stack: ['Laravel'], text: 'Website for a magician.' },
      { name: 'PanKravata', by: 'Šimon', stack: ['Laravel'], text: 'Website for the PanKravata brand.' },
      { name: 'MADMONQ', by: 'Antonín', stack: ['Shopify', 'Discord'], text: 'Shopify theme work and Discord community automation that we still maintain.' },
      { name: 'Blendscan', by: 'Antonín', stack: ['Kotlin', 'Jetpack Compose', 'Azure'], text: 'Android app for Blendlens with an Azure backend.' },
      { name: 'MCDM', url: 'https://github.com/Rountman/mcdm-edu-platform', by: 'Antonín', stack: ['React', 'Python'], text: 'Educational platform for multi-criteria decision making.' },
    ],
  },
  team: {
    title: 'Who we are',
    people: [
      { name: 'Antonín Pecka', role: 'Full-stack developer', text: 'Web apps in React and TypeScript, scroll websites and 3D. Started with C# and .NET, now builds websites from design to deployment.', links: [{ label: 'apecka.com', href: 'https://apecka.com' }, { label: 'GitHub', href: 'https://github.com/Rountman' }] },
      { name: 'Šimon Hrdý', role: 'Full-stack developer', text: 'Shoptet stores and add-ons, React and Next.js, PHP and Symfony. Accessible, pixel-perfect interfaces on web and mobile.', links: [{ label: 'simonhrdy.com', href: 'https://simonhrdy.com' }, { label: 'GitHub', href: 'https://github.com/simonhrdy' }] },
    ],
  },
  process: {
    title: 'How it works',
    getsLabel: 'You get',
    steps: [
      { title: 'Enquiry and call', text: 'Tell us what you need. We get back to you, talk through goals, scope and timing, and send a price estimate.', gets: ['Price and timing estimate', 'A clearly described scope'] },
      { title: 'Design', text: 'We prepare a storyboard: what happens in each section as you scroll, colours, fonts and copy. Nothing gets built without your approval.', gets: ['A storyboard of every section', 'Colours, fonts and copy to approve'] },
      { title: 'Build', text: 'We build section by section. Each one is measured for speed, accessibility and mobile before we move on.', gets: ['Ongoing previews on a test address', 'Measurements for every section'] },
      { title: 'Launch and care', text: 'We deploy the site, connect your domain and hand over everything you need. Changes and extensions are welcome afterwards too.', gets: ['The website on your domain', 'Handed-over access and a short guide'] },
    ],
  },
  tech: {
    title: 'What we work with',
    items: cs.tech.items,
    work: ['Presentation websites', 'Shoptet add-ons', 'Shopify themes', 'Turnkey online stores', 'Web apps', 'API integrations', 'Automation', 'Mobile apps'],
  },
  contact: {
    title: 'Let’s get started',
    lead: 'Tell us what you need. We reply within two working days.',
    form: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      service: 'What are you interested in',
      services: ['Custom scroll website', 'Shoptet / Shopify add-on', 'IT / other'],
      message: 'Message',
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
