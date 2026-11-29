import { MQ } from '../scripts/bp';
import { isCalm } from '../scripts/calm';

/**
 * PROTOTYP EFEKTU WEBU (kandidát do starteru: bgglow, viz HANDOFF.md). Červená z loga „létá“ v pozadí stránky:
 * dvě rozmazané záře (radiální gradient, ne filtr) obíhají po elipse přes šířku okna. U každé sekce stojí záře
 * na jedné straně, v přechodu mezi sekcemi přeletí na druhou (zleva doprava, u další sekce zpět) – dolním obloukem
 * tam, horním zpět, takže dvě sekce = jeden okruh. Druhá, menší záře je na elipse naproti.
 *
 * Slovník: trigger sekce v <main> (main > section) → rozsah od středu sekce i do středu sekce i + 1 (polovina
 * okruhu) → z: strana sekce i → do: strana sekce i + 1 → easing smootherstep (stojí uprostřed sekce, letí
 * v přechodu), dotahování 1 − e^(−6·dt) → hero: záře skryté, objeví se, když hero odjíždí → mobil: stejné,
 * menší záře, menší oblouk → fallback: bez JS nic (vrstva display: none), reduced motion / klidný režim = záře
 * stojí vlevo (bez pohybu), jen se za herem rozsvítí. Jen transform a opacity na fixní vrstvě za obsahem (z-index 0, main a patička nad ní):
 * žádný layout ani CLS; pozice sekcí se měří jen při změně velikosti (ResizeObserver na <main>), ne při scrollu.
 * Proč ne existující efekt: data-speed je paralaxa prvku v toku, ne prvek pevný v okně řízený hranicemi sekcí.
 */
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export function initBgGlow() {
  const field = document.querySelector<HTMLElement>('[data-glow]');
  if (!field) return () => {};
  const blobs = [...field.querySelectorAll<HTMLElement>('[data-glow-blob]')];
  const hero = document.querySelector<HTMLElement>('.hero');
  const sections = [...document.querySelectorAll<HTMLElement>('main > section')];
  if (!blobs.length || !sections.length) return () => {};

  const reduce = matchMedia(MQ.reduce);
  const mobile = matchMedia(MQ.mobile);
  let mids: number[] = [];
  let heroEnd = 0;
  let vw = innerWidth, vh = innerHeight;
  const cur = { phi: 0, o: 0 };
  let raf = 0, lastT = 0;

  const measure = () => {
    vw = innerWidth;
    vh = innerHeight;
    const y = scrollY;
    // střed sekce v souřadnicích scrollu (střed sekce = střed okna); kratší sekce než okno = její střed
    mids = sections.map((s) => { const r = s.getBoundingClientRect(); return r.top + y + r.height / 2 - vh / 2; });
    heroEnd = hero ? hero.offsetTop + hero.offsetHeight - vh : 0;
  };

  /** cíl: úhel na elipse (0 = vlevo, π = vpravo) a viditelnost */
  const target = () => {
    const s = scrollY;
    // viditelnost: v heru skryté, rozsvítí se během posledních 60 % okna, kdy hero odjíždí
    const o = hero ? clamp01((s - heroEnd + vh * 0.2) / (vh * 0.6)) : 1;
    let phi = 0;
    if (s >= mids[mids.length - 1]) phi = Math.PI * (mids.length - 1);
    else if (s > mids[0]) {
      let i = 0;
      while (i < mids.length - 2 && s >= mids[i + 1]) i++;
      const t = clamp01((s - mids[i]) / Math.max(1, mids[i + 1] - mids[i]));
      phi = Math.PI * (i + smoother(t));
    }
    return { phi, o };
  };

  const paint = () => {
    const m = mobile.matches;
    const ax = vw * (m ? 0.32 : 0.36), ay = vh * (m ? 0.14 : 0.2);
    blobs.forEach((b, k) => {
      const a = cur.phi + k * Math.PI;
      const x = vw / 2 - ax * Math.cos(a) * (k ? 0.85 : 1);
      const y = vh / 2 + ay * Math.sin(a) * (k ? 0.8 : 1) + (k ? vh * 0.08 : 0);
      b.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    });
    field.style.opacity = cur.o.toFixed(3);
  };

  const still = () => reduce.matches || isCalm();

  const tick = (t: number) => {
    raf = 0;
    const dt = lastT ? Math.min(0.1, (t - lastT) / 1000) : 1 / 60;
    lastT = t;
    const tg = target();
    if (still()) { cur.phi = 0; cur.o = tg.o; paint(); lastT = 0; return; } // stojí vlevo, jen se rozsvítí za herem
    const k = 1 - Math.exp(-6 * dt);
    cur.phi += (tg.phi - cur.phi) * k;
    cur.o += (tg.o - cur.o) * Math.min(1, k * 2);
    const settled = Math.abs(tg.phi - cur.phi) < 0.002 && Math.abs(tg.o - cur.o) < 0.005;
    if (settled) { cur.phi = tg.phi; cur.o = tg.o; }
    paint();
    if (settled) { lastT = 0; return; }
    raf = requestAnimationFrame(tick);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

  measure();
  const first = target();
  cur.phi = first.phi;
  cur.o = first.o;
  paint();
  field.classList.add('glow-on');

  const onResize = () => { measure(); kick(); };
  const ro = new ResizeObserver(onResize);
  ro.observe(document.querySelector('main') ?? document.body);
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', onResize);
  addEventListener('motion:calm', kick);
  reduce.addEventListener('change', kick);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    removeEventListener('scroll', kick);
    removeEventListener('resize', onResize);
    removeEventListener('motion:calm', kick);
    reduce.removeEventListener('change', kick);
    field.classList.remove('glow-on');
    field.style.opacity = '';
    for (const b of blobs) b.style.transform = '';
  };
}
