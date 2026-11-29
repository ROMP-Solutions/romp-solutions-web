/**
 * Obsah webu romp-solutions (CLAUDE.md: obsah jen v src/data/*.ts, nikdy natvrdo v komponentách).
 * Kostra ze starteru: texty níže popisují, co do pole patří. Vyplní se podle BRIEF.md skutečným obsahem
 * (žádný zástupný text ani zástupné kontakty na produkci). Kostra má tolik obsahu, aby prošla bránou
 * (pokrytí okna ≥ 30 % v každém kroku ½ obrazovky); skutečný obsah musí projít stejně.
 */
export const site = {
  name: 'romp-solutions',
  lang: 'cs',
  title: 'romp-solutions',
  description: 'Popis webu (max. ~155 znaků) podle BRIEF.md.',
  hero: {
    title: 'romp-solutions',
    lead: 'Jedna věta o tom, co web nabízí. Text hera je LCP prvek, proto je to text, ne obrázek.',
    /** 2–4 krátké body pod CTA: hlavní důvody, proč zvolit právě tuto nabídku (BRIEF.md) */
    points: [
      { title: 'Nabídka', text: 'co přesně web prodává nebo nabízí, jednou větou' },
      { title: 'Pro koho', text: 'komu je nabídka určená a v čem mu pomůže' },
      { title: 'Další krok', text: 'co návštěvník udělá teď: rezervace, poptávka, telefon' },
    ],
  },
  /** sekce stránky v pořadí storyboardu z BRIEF.md */
  sections: [
    {
      id: 'nabidka',
      title: 'Nabídka',
      lead: 'Úvodní věta sekce podle BRIEF.md: co návštěvník v sekci najde a proč je to pro něj důležité.',
      items: [
        { title: 'První položka', text: 'Krátký popis první služby, produktu nebo části nabídky, dvě až tři věty.' },
        { title: 'Druhá položka', text: 'Krátký popis druhé části nabídky. Obsah vždy jako HTML text, ne v obrázku.' },
        { title: 'Třetí položka', text: 'Krátký popis třetí části nabídky. Ceny a jména patří do textu, ne do grafiky.' },
      ],
    },
  ],
  /** hlavní CTA: trvale v hlavičce (slot cta) i v heru */
  cta: { label: 'Kontakt', href: '#kontakt' },
  contactLead: 'Kontaktní údaje a způsob objednání doplní BRIEF.md. Prázdná pole se na stránce nezobrazí.',
  /** u gastra: adresa, otevírací doba, telefon na 1. obrazovce / v hlavičce (BRIEF.md) */
  contact: { address: '', hours: '', phone: '' },
  /** soukromé akce: true = noindex (BRIEF.md) */
  noindex: false,
};
