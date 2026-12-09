// Rozpočet scrollu: řízený scroll = délka sjednocení intervalů držení (sticky prvky + GSAP piny) / výška okna.
//
// Interval = úsek pozice scrollu [start, end] v px dokumentu, kdy prvek stojí vůči oknu:
//   sticky (top ≠ auto): start = přirozená horní hrana prvku − top; end = spodní hrana obsahu rodiče − margin-bottom −
//     výška prvku − top. Přirozená pozice se čte s position: static (na okamžik, bez vykreslení; tok se nemění).
//   GSAP pin (.pin-spacer nejvyšší úrovně): start = horní hrana spaceru (start „top top“), délka = spacer − pinovaný prvek.
// Překryvy se počítají jednou: karty data-stack sdílejí rodiče, jejich intervaly leží v intervalu první karty,
// takže stoh je jeden interval (dřív se (rodič − karta) / okno sčítalo za každou kartu = N×).
// Rozpad po sekcích: sekce = nejbližší <section> předek (u pinu předek pinovaného prvku).
//
// STICKY_INTERVALS běží v prohlížeči (page.evaluate, musí být soběstačná), summarizeBudget a unionLength v Node.

export const STICKY_INTERVALS = () => {
  const vh = innerHeight;
  const inner = document.querySelector('[data-analyze-scroller]');
  const H = inner ? inner.scrollHeight : document.documentElement.scrollHeight;
  const maxScroll = Math.max(0, H - vh);
  const sy = inner ? inner.scrollTop : scrollY;
  const label = (el) => {
    const sec = el.closest('section');
    if (!sec) return '(bez section)';
    if (sec.id) return '#' + sec.id;
    const al = sec.getAttribute('aria-label');
    if (al) return `section[aria-label="${al.slice(0, 40)}"]`;
    const cls = sec.className?.toString().trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.');
    return cls ? 'section.' + cls : `section[${[...document.querySelectorAll('section')].indexOf(sec)}]`;
  };
  const cand = [];
  let n = 0;
  for (const el of document.querySelectorAll('body *')) {
    if (++n > 8000) break;
    const cs = getComputedStyle(el);
    if (cs.position !== 'sticky' || !el.parentElement || cs.display === 'none') continue;
    if (cs.top === 'auto') continue; // svisle drží jen top (bottom-sticky / vodorovné sticky nejsou řízený scroll)
    if (el.parentElement.offsetHeight <= vh * 1.5) continue; // krátký rodič = ne scéna (stejný práh jako dřív)
    cand.push({ el, cs, top: parseFloat(cs.top) || 0 });
  }
  // přirozené pozice: všechny najednou na static, přečíst, vrátit (jeden přepočet layoutu, žádné vykreslení)
  const prev = cand.map(({ el }) => [el.style.getPropertyValue('position'), el.style.getPropertyPriority('position')]);
  for (const { el } of cand) el.style.setProperty('position', 'static', 'important');
  const geo = cand.map(({ el }) => {
    const r = el.getBoundingClientRect();
    const p = el.parentElement, pcs = getComputedStyle(p), pr = p.getBoundingClientRect();
    return { top: r.top + sy, h: r.height, pBottom: pr.bottom + sy - parseFloat(pcs.paddingBottom) - parseFloat(pcs.borderBottomWidth), pH: p.offsetHeight };
  });
  cand.forEach(({ el }, i) => { if (prev[i][0]) el.style.setProperty('position', prev[i][0], prev[i][1]); else el.style.removeProperty('position'); });
  const items = [];
  cand.forEach(({ el, cs, top }, i) => {
    const g = geo[i];
    const start = Math.max(0, g.top - top);
    const end = Math.min(maxScroll, g.pBottom - parseFloat(cs.marginBottom) - g.h - top);
    items.push({
      kind: 'sticky', start: Math.round(start), end: Math.round(Math.max(start, end)), section: label(el),
      cls: el.className?.toString().slice(0, 40) || el.tagName.toLowerCase(),
      naive: (g.pH - g.h) / vh, // starý výpočet (rodič − prvek) / okno, jen pro srovnání
    });
  });
  for (const s of document.querySelectorAll('.pin-spacer')) {
    if (s.parentElement.closest('.pin-spacer')) continue;
    const child = s.firstElementChild;
    const start = Math.max(0, s.getBoundingClientRect().top + sy);
    const len = s.offsetHeight - (child ? child.offsetHeight : 0);
    items.push({ kind: 'pin', start: Math.round(start), end: Math.round(Math.min(maxScroll, start + Math.max(0, len))), section: label(child || s), cls: child?.id || child?.className?.toString().slice(0, 40) || '', naive: len / vh });
  }
  return { vh, maxScroll, items };
};

// délka sjednocení intervalů [a, b] (px), překryvy jednou
export const unionLength = (ivs) => {
  const s = ivs.filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0]);
  let total = 0, ca = null, cb = null;
  for (const [a, b] of s) {
    if (ca === null || a > cb) { if (ca !== null) total += cb - ca; ca = a; cb = b; }
    else cb = Math.max(cb, b);
  }
  if (ca !== null) total += cb - ca;
  return total;
};

// → afterScroll.sticky: { screens (sticky + piny sjednoceně = řízený scroll), stickyScreens, pinScreens, naive, sections[] }
export const summarizeBudget = (raw) => {
  if (!raw || raw.error || !raw.vh) return raw ?? null;
  const { vh, maxScroll, items } = raw;
  const scr = (px) => +(px / vh).toFixed(2);
  const iv = (list) => list.map((x) => [x.start, x.end]);
  const sticky = items.filter((x) => x.kind === 'sticky'), pins = items.filter((x) => x.kind === 'pin');
  const bySec = new Map();
  for (const x of items) { if (!bySec.has(x.section)) bySec.set(x.section, []); bySec.get(x.section).push(x); }
  const sections = [...bySec].map(([section, list]) => ({
    section,
    startPct: +(100 * Math.min(...list.map((x) => x.start)) / Math.max(1, maxScroll)).toFixed(1),
    screens: scr(unionLength(iv(list))),
    sticky: list.filter((x) => x.kind === 'sticky').length,
    pins: list.filter((x) => x.kind === 'pin').length,
    naive: +list.reduce((a, x) => a + x.naive, 0).toFixed(2),
    items: list.map((x) => `${x.kind === 'pin' ? 'pin ' : ''}${x.cls}:${scr(x.end - x.start)}`).slice(0, 8),
  })).sort((p, q) => p.startPct - q.startPct);
  return {
    screens: scr(unionLength(iv(items))),
    stickyScreens: scr(unionLength(iv(sticky))),
    pinScreens: scr(unionLength(iv(pins))),
    naive: +items.reduce((a, x) => a + x.naive, 0).toFixed(2),
    sections,
  };
};

// řízený scroll z afterScroll (nový tvar; starý = pole sticky → starý součet, jen pro čtení starých metrics.json)
export const controlledScreens = (d) => {
  if (!d) return null;
  if (d.sticky && !Array.isArray(d.sticky) && typeof d.sticky.screens === 'number') return d.sticky.screens;
  return +((d.pinScreens ?? 0) + (Array.isArray(d.sticky) ? d.sticky : []).reduce((a, s) => a + s.screens, 0)).toFixed(2);
};

// krátký textový popis pro tabulky
export const describeBudget = (st) => {
  if (!st) return '–';
  if (Array.isArray(st)) return st.map((x) => `${x.cls}@${x.startPct}:${x.screens}`).join(', ');
  return `${st.screens} obr. (sticky ${st.stickyScreens}, piny ${st.pinScreens}; dřív ${st.naive}) | ` + st.sections.map((s) => `${s.section}@${s.startPct}%:${s.screens}`).join(', ');
};
