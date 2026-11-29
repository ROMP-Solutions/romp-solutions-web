/**
 * PROTOTYP EFEKTU WEBU (kandidát do starteru: snake, viz HANDOFF.md). Červená z loga jako „had“ v pozadí stránky:
 * jedna souvislá rozmazaná čára, která se u každé sekce drží spíš u jednoho kraje a mezi sekcemi se oblým obloukem
 * přehoupne na druhý (zleva doprava, u další sekce zpět) – až přes patičku, kde odjede za okraj. Trasa je hladká
 * (Catmull-Rom přes body), ale ne dokonale pravidelná: body mají pevné pseudonáhodné odchylky (seed), takže se had
 * vlní organicky. Při scrollu se „plazí“: čára je odkrytá jen po hlavu s měkkým koncem.
 *
 * Slovník: trigger sekce v <main> (main > section, od první sekce za herem) + patička → rozsah celá stránka,
 * scroll(root) → z: hlava v 62 % výšky okna → do: hlava za koncem patičky (celá čára odkrytá) → easing lineárně se
 * scrollem (CSS scroll-driven, synchronně se scrollem na compositoru) → mobil: tenčí čára blíž krajům, menší blur
 * → fallback: bez JS nic (vrstva display: none); reduced motion / klidný režim / prohlížeč bez animation-timeline
 * = celá čára stojí odkrytá (bez pohybu).
 *
 * Jak: SVG s cestou (3 vrstvené tahy + filter: blur, statické = vykreslí se jednou; ve čtvrtinovém rozlišení zvětšené
 * 4×, init až po načtení v nečinnosti – kvůli TBT) v ořezu .snake-reveal s měkkou
 * maskou na spodní hraně. Ořez jede transformem dolů s hlavou a .snake-hold uvnitř stejně velkým protipohybem stojí (dvě
 * CSS animace na stejné scroll timeline) → odkrývání bez překreslování. Vrstva leží v <main> (z-index −1: nad
 * pozadím sekcí, pod obsahem) a výškou přesahuje přes patičku (patička z-index 2 nad ní). JS jen měří sekce
 * a skládá cestu při změně velikosti (ResizeObserver), ne při scrollu. Žádný layout ani CLS.
 * Proč ne existující efekt: data-rule kreslí rovnou čáru v jedné sekci, ne cestu přes celou stránku podle sekcí.
 */
const HEAD = 0.62; // poloha hlavy hada ve výšce okna na začátku
const SEED = 7;
const LOWRES = 4; // = scale() v .snake-svg (site.css)

/** mulberry32: stejná „náhoda“ při každém sestavení → trasa se při změně velikosti nepřeskládá jinak */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function initSnake() {
  const root = document.querySelector<HTMLElement>('[data-snake]');
  const main = document.querySelector<HTMLElement>('main');
  if (!root || !main) return () => {};
  const svg = root.querySelector<SVGSVGElement>('[data-snake-svg]');
  const paths = [...root.querySelectorAll<SVGPathElement>('[data-snake-path]')];
  const sections = [...main.querySelectorAll<HTMLElement>(':scope > section')];
  const footer = document.querySelector<HTMLElement>('body > footer, .footer');
  if (!svg || !paths.length || !sections.length) return () => {};

  let key = '';
  const build = () => {
    const W = main.clientWidth;
    const vh = innerHeight;
    const mobile = W < 900;
    const mt = main.getBoundingClientRect().top + scrollY;
    const areas = [...sections, ...(footer ? [footer] : [])].map((s) => {
      const r = s.getBoundingClientRect();
      return { top: r.top + scrollY - mt, h: r.height };
    });
    const last = areas[areas.length - 1];
    const H = Math.ceil(last.top + last.h);
    const k = `${W}x${vh}|${areas.map((b) => `${Math.round(b.top)}:${Math.round(b.h)}`).join(',')}`;
    if (k === key) return;
    key = k;

    // body trasy: v každé oblasti víc bodů u „jejího“ kraje (dlouhé sekce víc), s odchylkou do středu a do stran
    const rand = rng(SEED);
    const edge = mobile ? 0.07 : 0.1;
    const reach = mobile ? 0.1 : 0.16; // jak daleko do středu se had smí vlnit
    const pts: [number, number][] = [];
    const y0 = areas[0].top;
    pts.push([-W * 0.12, y0 - vh * 0.5], [W * edge * 0.6, y0 - vh * 0.15]);
    areas.forEach((b, i) => {
      const right = i % 2 === 1;
      const n = Math.max(2, Math.round(b.h / (mobile ? 520 : 650)));
      for (let j = 0; j < n; j++) {
        const t = n === 1 ? 0.5 : j / (n - 1);
        const y = b.top + b.h * (0.18 + 0.64 * t) + (rand() - 0.5) * b.h * 0.08;
        const off = W * (edge + reach * (0.15 + 0.85 * rand()));
        pts.push([right ? W - off : off, y]);
      }
    });
    // konec: za patičkou odjede za opačný okraj
    const endRight = areas.length % 2 === 1;
    pts.push([endRight ? W * 1.12 : -W * 0.12, H + vh * 0.1]);

    // Catmull-Rom → kubické Bézierovy křivky (hladké, prochází body)
    const f = (n: number) => n.toFixed(1);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
    }
    root.style.height = `${H}px`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    // čtvrtinové rozlišení (CSS .snake-svg: scale(4)) – čára je rozmazaná, plné rozlišení jen zbytečně rasterizuje
    svg.setAttribute('width', String(Math.ceil(W / LOWRES)));
    svg.setAttribute('height', String(Math.ceil(H / LOWRES)));
    for (const p of paths) p.setAttribute('d', d);
    // dráha hlavy (souřadnice vrstvy = <main>): na začátku v 62 % okna, na konci scrollu za koncem patičky
    const fade = vh * 0.28;
    root.style.setProperty('--snake-h', `${H}px`);
    root.style.setProperty('--snake-from', `${f(vh * HEAD - mt)}px`);
    root.style.setProperty('--snake-to', `${f(H + fade)}px`);
    root.classList.add('snake-on');
  };

  build();
  let raf = 0;
  const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; build(); }); };
  const ro = new ResizeObserver(schedule);
  ro.observe(main);
  if (footer) ro.observe(footer);
  addEventListener('resize', schedule);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    removeEventListener('resize', schedule);
    root.classList.remove('snake-on');
    root.style.height = '';
  };
}
