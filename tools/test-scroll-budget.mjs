// Test rozpočtu scrollu (tools/scroll-budget.mjs) na fixture tools/fixtures/scroll-budget.html, okno 1280×800.
//
//   node tools/test-scroll-budget.mjs        (npm run check:budget, v bráně starteru probe „budget“)
//
// Ověří:
//   - unionLength: překryv a dotyk se počítají jednou, prázdné a obrácené intervaly 0
//   - stoh 3 a 4 karet se sdíleným rodičem = jeden interval (sjednocení = interval 1. karty): 1,25 a 1,875 obr.
//     (dřívější součet po kartách 3,75 a 7,5 obr. zůstává jen jako `naive`)
//   - dvě sticky scény za sebou bez překryvu: sjednocení = součet (2 + 1,5 obr.)
//   - pin (.pin-spacer) 1 obr.; řízený scroll celkem = 7,625 obr.
//   - měření vrátí inline position karet a scroll stránky beze změny
// Exit 1, když něco neprojde.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { STICKY_INTERVALS, summarizeBudget, unionLength } from './scroll-budget.mjs';

const fails = [];
const check = (name, got, want, tol = 0.011) => {
  const ok = typeof want === 'number' ? Math.abs(got - want) <= tol : got === want;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}: ${JSON.stringify(got)}${ok ? '' : ` (čekáno ${JSON.stringify(want)})`}`);
  if (!ok) fails.push(name);
};

check('union: překryv', unionLength([[0, 10], [5, 15], [20, 30], [12, 14]]), 25, 0);
check('union: dotyk', unionLength([[0, 5], [5, 8]]), 8, 0);
check('union: vnořený', unionLength([[0, 100], [10, 20], [30, 90]]), 100, 0);
check('union: prázdný a obrácený', unionLength([[5, 5], [9, 3]]), 0, 0);
check('union: bez intervalů', unionLength([]), 0, 0);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.setContent(readFileSync(join(import.meta.dirname, 'fixtures', 'scroll-budget.html'), 'utf8'));
for (const y of [0, 3000]) { // výsledek nezávisí na pozici scrollu (karty v držení i mimo)
  await page.evaluate((v) => scrollTo(0, v), y);
  const raw = await page.evaluate(STICKY_INTERVALS);
  const st = summarizeBudget(raw);
  const sec = Object.fromEntries(st.sections.map((s) => [s.section, s]));
  const ivs = (id) => raw.items.filter((x) => x.section === id).map((x) => [x.start, x.end]);
  console.log(`\nscroll ${y} px`);
  for (const [id, n, scr, naive] of [['#stack3', 3, 1.25, 3.75], ['#stack4', 4, 1.875, 7.5]]) {
    check(`${id}: počet karet`, sec[id]?.sticky, n);
    check(`${id}: sjednoceně obr.`, sec[id]?.screens, scr);
    check(`${id}: stoh = jeden interval (sjednocení = interval 1. karty)`, unionLength(ivs(id)), ivs(id)[0][1] - ivs(id)[0][0], 0);
    check(`${id}: dřívější součet po kartách`, sec[id]?.naive, naive);
  }
  check('#scene-a obr.', sec['#scene-a']?.screens, 2);
  check('#scene-b obr.', sec['#scene-b']?.screens, 1.5);
  check('scény A + B: sjednocení = součet', +(unionLength([...ivs('#scene-a'), ...ivs('#scene-b')]) / raw.vh).toFixed(3), 3.5, 0.001);
  check('#pin obr.', sec['#pin']?.screens, 1);
  check('#pin počet pinů', sec['#pin']?.pins, 1);
  check('sticky celkem obr.', st.stickyScreens, 1.25 + 1.875 + 3.5);
  check('piny celkem obr.', st.pinScreens, 1);
  check('řízený scroll celkem obr.', st.screens, 7.625);
  check('dřívější výpočet celkem obr.', st.naive, 3.75 + 7.5 + 3.5 + 1);
  const after = await page.evaluate(() => ({
    y: scrollY,
    inline: [...document.querySelectorAll('.card')].map((c) => c.style.position),
    computed: [...new Set([...document.querySelectorAll('.card,.scene-sticky')].map((c) => getComputedStyle(c).position))],
  }));
  check('scroll beze změny', after.y, y, 0);
  check('inline position 1. karty vrácená', after.inline[0], 'sticky');
  check('ostatní karty bez inline position', after.inline.slice(1).every((v) => v === ''), true);
  check('computed position = sticky', after.computed.join(','), 'sticky');
}
await browser.close();
console.log(fails.length ? `\nNEPROŠLO (${fails.length}): ${fails.join('; ')}` : '\nPROŠLO');
process.exit(fails.length ? 1 : 0);
