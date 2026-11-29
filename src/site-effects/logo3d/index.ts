import { gsap } from '../../scripts/motion/core';
import { MQ } from '../../scripts/bp';
import { isCalm } from '../../scripts/calm';
import { LOGO } from './logo';

/**
 * PROTOTYP EFEKTU WEBU (kandidát do starteru: logo3d, viz HANDOFF.md). Hlavní moment hera: bílé P a červený tah
 * se podle scrollu složí do loga ROMP (tah přiletí zprava zdola a zacvakne pod oblouk P jako noha R).
 *
 * Slovník: trigger hero [data-logo3d] → rozsah desktop sticky 120svh (rodič 220svh, CSS .motion, top top →
 * bottom bottom = sticky bez dojezdu), mobil bez sticky: 1,8 s po načtení (zpoždění 0,6 s, power2.inOut; scroll
 * hera je na mobilu na řízení moc krátký) → z: P natočené v hloubce, tah mimo logo vpravo dole → do: hotové logo čelně → easing scrub, ve 3D
 * dotahování 1 − e^(−12·dt) → mobil: menší logo nad textem, DPR ≤ 1,5 → fallback: bez JS / reduced motion /
 * klidný režim = hotové logo (2D SVG), bez WebGL / OffscreenCanvas / Save-Data / ?nogl = 2D vrstvy se skládají
 * stejně (transform), jen bez hloubky.
 *
 * Vrstvy (LogoStage.astro): 2 SVG (P, tah) přes sebe = vždy čitelné logo, nad nimi canvas (aria-hidden).
 * 3D: po LCP + idle (nebo při prvním scrollu) worker zkusí WebGL bez softwarového rendereru, teprve pak stáhne
 * three.js (scene.ts) a kreslí do OffscreenCanvas mimo hlavní vlákno. Po prvním snímku třída logo3d-live:
 * canvas 0 → 1, 2D vrstvy 1 → 0 (CSS). Hlavní vlákno posílá jen stav (průběh, ukazatel, rozměr) při změně.
 * Jen transform / opacity; z-pořadí a výška hera jen z CSS (žádný posun layoutu po načtení).
 */

type FromWorker = { type: 'caps'; ok: boolean; reason?: string } | { type: 'frame' } | { type: 'error'; message: string };

const params = new URLSearchParams(location.search);
const saveData = () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const canOffscreen = () => typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined'
  && 'transferControlToOffscreen' in HTMLCanvasElement.prototype;

/** po LCP → idle (pojistka 4 s), stejně jako 3D jádro (core/index.ts) */
function afterLcp(fn: () => void) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 2000 });
    else setTimeout(fn, 200);
  };
  if (PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint')) {
    const po = new PerformanceObserver(() => { po.disconnect(); requestAnimationFrame(() => setTimeout(go, 0)); });
    po.observe({ type: 'largest-contentful-paint', buffered: true });
  } else if (document.readyState === 'complete') requestAnimationFrame(() => setTimeout(go, 0));
  else addEventListener('load', () => requestAnimationFrame(() => setTimeout(go, 0)), { once: true });
  setTimeout(go, 4000);
  return go;
}

export function initLogo3d() {
  const root = document.querySelector<HTMLElement>('[data-logo3d]');
  if (!root) return;
  const stage = root.querySelector<HTMLElement>('[data-logo3d-stage]')!;
  const flatP = root.querySelector<SVGElement>('[data-logo3d-p]')!;
  const flatR = root.querySelector<SVGElement>('[data-logo3d-r]')!;
  let canvas = root.querySelector<HTMLCanvasElement>('[data-logo3d-canvas]')!;
  if (!stage || !flatP || !flatR || !canvas) return;

  const state = { p: 1, mx: 0, my: 0, mobile: matchMedia(MQ.mobile).matches, visible: true };
  let worker: Worker | null = null;
  let booted = false;
  let allowed = false; // smí běžet 3D (motion a nic jiného nebrání)

  // ── stav do workeru: max. 1× za snímek, jen při změně
  let raf = 0;
  let last = '';
  const send = () => {
    raf = 0;
    if (!worker) return;
    const r = canvas.getBoundingClientRect();
    const msg = {
      type: 'state', p: +state.p.toFixed(4), mx: +state.mx.toFixed(3), my: +state.my.toFixed(3),
      w: Math.round(r.width), h: Math.round(r.height), dpr: Math.min(window.devicePixelRatio || 1, state.mobile ? 1.5 : 2),
      mobile: state.mobile, visible: state.visible && !document.hidden,
    };
    const key = JSON.stringify(msg);
    if (key === last) return;
    last = key;
    worker.postMessage(msg);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(send); };

  const stop3d = () => {
    worker?.terminate();
    worker = null;
    if (booted) {
      // převzetí do OffscreenCanvas je jednosměrné: pro další start nový canvas
      const fresh = canvas.cloneNode(false) as HTMLCanvasElement;
      canvas.replaceWith(fresh);
      canvas = fresh;
    }
    booted = false;
    root.classList.remove('logo3d-live');
  };
  const why = () => (params.has('nogl') ? 'nogl' : saveData() ? 'save-data' : !canOffscreen() ? 'no-offscreen' : null);

  const boot = () => {
    if (booted || !allowed || why()) return;
    booted = true;
    const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module', name: 'logo3d' });
    worker = w;
    w.onerror = (e) => { console.warn('[logo3d] worker selhal → 2D logo', e.message); stop3d(); };
    w.onmessage = (e: MessageEvent<FromWorker>) => {
      const m = e.data;
      if (m.type === 'caps') {
        if (!m.ok) { worker?.terminate(); worker = null; return; } // zůstane 2D (canvas převzatý není)
        const off = canvas.transferControlToOffscreen();
        w.postMessage({ type: 'init', canvas: off, colors: LOGO.colors, mobile: state.mobile }, [off]);
        last = '';
        send();
      } else if (m.type === 'frame') {
        root.classList.add('logo3d-live');
      } else if (m.type === 'error') {
        console.warn('[logo3d] scéna selhala → 2D logo', m.message);
        stop3d();
      }
    };
    w.postMessage({ type: 'caps' });
  };

  // ── 2D skládání (stejná dráha jako 3D, jen v rovině): časová osa 0 → 1 = průběh scrollu
  let mm: ReturnType<typeof gsap.matchMedia>;
  const setup = () => {
    mm = gsap.matchMedia();
    mm.add({ motion: isCalm() ? 'not all' : MQ.motion, desktop: MQ.desktop }, (ctx) => {
      const c = ctx.conditions as { motion: boolean; desktop: boolean };
      state.mobile = !c.desktop;
      allowed = c.motion;
      if (!c.motion) { state.p = 1; stop3d(); return; }

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
      tl.fromTo(flatP, { rotationY: -38, xPercent: -7, scale: 0.9, transformPerspective: 900 },
        { rotationY: 0, xPercent: 0, scale: 1, duration: 0.8, ease: 'power2.inOut' }, 0)
        .fromTo(flatR, { xPercent: 24, yPercent: 17, rotation: -48, scale: 1.3 },
          { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, duration: 0.8, ease: 'power3.inOut' }, 0.08)
        // zacvaknutí: krátký „dosed“ tahu
        .to(flatR, { scale: 1.06, duration: 0.06, ease: 'power2.out' }, 0.88)
        .to(flatR, { scale: 1, duration: 0.06, ease: 'power2.in' }, 0.94);

      const apply = (p: number) => { state.p = p; tl.progress(p); wake(); };
      if (!c.desktop) {
        // mobil: hero bez sticky, na řízení scrollem je krátký → logo se složí samo po načtení (jediný moment při načtení)
        const o = { p: 0 };
        apply(0);
        const tw = gsap.to(o, { p: 1, duration: 1.8, delay: 0.6, ease: 'power2.inOut', onUpdate() { apply(o.p); } });
        return () => { tw.kill(); tl.revert(); };
      }
      // desktop: průběh přímo z polohy hera (top top → bottom bottom), bez vlastního ScrollTriggeru: pořadí triggerů
      // knihovny (registr, probe fonts) pak nezávisí na tom, kdy se tento modul spustí. Lenis hýbe nativním scrollem.
      let frame = 0;
      const measure = () => {
        frame = 0;
        const r = root.getBoundingClientRect();
        const len = r.height - window.innerHeight;
        apply(len > 0 ? Math.min(1, Math.max(0, -r.top / len)) : 1);
      };
      const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      measure();
      return () => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
        cancelAnimationFrame(frame);
        tl.revert();
      };
    });
  };
  setup();
  addEventListener('motion:calm', () => { mm.revert(); setup(); if (allowed && !booted) boot(); });

  // ── ukazatel (jen desktop s myší), viditelnost, rozměr
  addEventListener('pointermove', (e) => {
    if (state.mobile || e.pointerType !== 'mouse') return;
    state.mx = e.clientX / window.innerWidth - 0.5;
    state.my = e.clientY / window.innerHeight - 0.5;
    wake();
  }, { passive: true });
  new IntersectionObserver(([en]) => { state.visible = en.isIntersecting; wake(); }).observe(root);
  addEventListener('resize', wake);
  document.addEventListener('visibilitychange', wake);

  // ── start 3D: po LCP + idle, nebo dřív při prvním scrollu
  afterLcp(boot);
  addEventListener('scroll', function first() { removeEventListener('scroll', first); boot(); }, { passive: true });
}
