/**
 * PROTOTYP WEBU (kandidát do starteru: přesná kotva klidného režimu, viz HANDOFF.md). Přepnutí „Bez animací“
 * mění layout (hero ztratí sticky výšku, karty služeb nejsou sticky, …). Knihovna (motion/index.ts) vrací stránku
 * jen na začátek nejbližší SEKCE – uvnitř dlouhé sekce nebo po změně výšek nad oknem uživatel skočil o stovky px
 * (změřeno 2026-11-29: desktop až 863 px, mobil 138–452 px).
 *
 * Tady se kotví přesný prvek, na který se uživatel dívá: tlačítko, na které klikl (přepínač v Ukázce), nebo když
 * klikl v hlavičce, text (nadpis, odstavec, položka, obrázek) nejblíž horní třetině okna. Zachytí se při kliku
 * (capture, ještě před přepnutím), po přepnutí se v každém snímku (rAF = před vykreslením, takže skok není vidět)
 * vrací na stejnou polohu v okně, dokud se layout neusadí (knihovna inicializuje efekty po úlohách a na konci
 * sama posune na sekci). Uživatelův scroll nebo klik (kolečko, dotyk, klávesy, ukazatel) držení hned ukončí.
 *
 * Kotva nesmí být uvnitř prvku, který se v okně drží nebo jede jinou rychlostí než stránka (sticky hero a karty
 * služeb, paralaxa týmu, odkrývaná okna projektů): jeho poloha v okně na scroll nereaguje (nebo jinak), korekce
 * by stránku „odvezla“ (změřeno: text sticky karty → ujetí o tisíce px). Když v okně nic jiného není, vezme se
 * nejbližší běžný text i mimo okno (např. nadpis sekce nad ním). Pojistka: když prvek na posun nereaguje, konec.
 */
const SEL = 'main :is(h1, h2, h3, p, li, dt, dd, img, label, button)';
/** obaly, které se při scrollu drží (sticky) nebo jedou vlastní rychlostí – kotva uvnitř nich nefunguje */
const MOVING = '.hero, [data-stack], .person, [data-reveal], [data-speed], .snake';
const MAX_MS = 2500;
const STABLE_FRAMES = 12;

type Anchor = { el: Element; top: number };

/** prvek obsahu nejblíž horní třetině okna (pod hlavičkou); přednostně v okně, jinak nejbližší mimo něj */
function pickContent(): Anchor | null {
  const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
  const ref = header + (innerHeight - header) * 0.3;
  let best: (Anchor & { d: number }) | null = null;
  for (const el of document.querySelectorAll(SEL)) {
    if (el.closest(MOVING)) continue;
    const r = el.getBoundingClientRect();
    if (!r.height || !r.width) continue;
    const off = r.bottom <= header || r.top >= innerHeight;
    // menší prvky přednostně (nadpis, odstavec); mimo okno jen když v okně nic není
    const d = Math.abs(r.top - ref) + (r.height > innerHeight * 0.6 ? innerHeight : 0) + (off ? innerHeight * 4 : 0);
    if (!best || d < best.d) best = { el, top: r.top, d };
  }
  return best && { el: best.el, top: best.top };
}

export function initCalmAnchor() {
  let pending: Anchor | null = null;
  let stop: (() => void) | null = null;

  const onClick = (e: Event) => {
    const t = (e.target as Element | null)?.closest('[data-calm-toggle], [data-calm-demo]');
    if (!t || (t as HTMLButtonElement).disabled) return;
    // klik v obsahu (Ukázka): kotva = samotné tlačítko; v hlavičce (fixní): text u horní třetiny okna
    pending = t.closest('main') ? { el: t, top: t.getBoundingClientRect().top } : pickContent();
  };

  const USER = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  const hold = (a: Anchor) => {
    stop?.();
    const t0 = performance.now();
    let stable = 0;
    let raf = 0;
    // jen skutečný vstup uživatele (syntetický pointerdown pro Lenis níže držení neukončí)
    const onUser = (e: Event) => { if (e.isTrusted) end(); };
    const end = () => {
      cancelAnimationFrame(raf);
      for (const ev of USER) removeEventListener(ev, onUser);
      stop = null;
    };
    for (const ev of USER) addEventListener(ev, onUser, { passive: true });
    let lastD = 0;
    let deaf = 0;
    const tick = () => {
      if (!a.el.isConnected) return end();
      const d = a.el.getBoundingClientRect().top - a.top;
      // pojistka: po korekci se prvek skoro nepohnul (sticky / vlastní rychlost) → držet nejde, nic dál neposouvat
      deaf = lastD && Math.abs(d) > 0.5 && Math.sign(d) === Math.sign(lastD) && Math.abs(d) > Math.abs(lastD) * 0.8 ? deaf + 1 : 0;
      if (deaf >= 4) return end();
      lastD = Math.abs(d) > 0.5 ? d : 0;
      if (Math.abs(d) > 0.5) {
        // Lenis (plynulý scroll, při zapnutých animacích na desktopu) po znovuvytvoření dojíždí ke svému cíli a nativní
        // posun by přebil (přetahovaná až do MAX_MS). Instance není zvenku dostupná (knihovna), ale Lenis na
        // pointerdown prostředním tlačítkem volá reset() = zahodí cíl a převezme aktuální polohu.
        if (document.documentElement.classList.contains('lenis')) dispatchEvent(new PointerEvent('pointerdown', { button: 1 }));
        window.scrollTo(0, window.scrollY + d);
        stable = 0;
      } else stable++;
      if (performance.now() - t0 > MAX_MS || (stable >= STABLE_FRAMES && performance.now() - t0 > 1000)) return end();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    stop = end;
  };

  const onCalm = () => {
    if (!pending) return;
    const a = pending;
    pending = null;
    hold(a);
  };

  document.addEventListener('click', onClick, true);
  addEventListener('motion:calm', onCalm);
  return () => {
    stop?.();
    document.removeEventListener('click', onClick, true);
    removeEventListener('motion:calm', onCalm);
  };
}
