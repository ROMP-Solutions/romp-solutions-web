# Brána – 2026-12-22 21:53

| Stránka | Typ | Perf · A11y · BP · SEO | TBT / rozpočet | LCP | Chyby | CLS scroll | Bez JS | Váha mobil | Rozpočet scrollu | Preloader | Výsledek |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | web | 81 · 100 · 100 · 100 | 764 / 150 ms | 754 ms h1.hero-title > span.ht | 0 | 0 | 0 skrytých | 798 / 6144 KB (plna) | piny 0/2, řízený 3.1/10 obr., délka 14.33 obr. | OK | NE: Perf 81 < 90; TBT 764 ms > rozpočet 150 ms |
| `/en/` | web | 97 · 100 · 100 · 100 | 191 / 150 ms | 753 ms h1.hero-title > span.ht | 0 | 0 | 0 skrytých | 798 / 6144 KB (plna) | piny 0/2, řízený 3.2/10 obr., délka 14.54 obr. | OK | NE: TBT 191 ms > rozpočet 150 ms |

| Probe | Výsledek | Doba |
|---|---|---|
| registry | OK | 0 min 15 s |
| cls | OK | 0 min 50 s |
| header | OK | 2 min 5 s |
| calm | OK | 1 min 11 s |
| fonts | OK | 0 min 26 s |
| invariants | OK (varování pokrytí 19) | 3 min 29 s |

Sitemap: OK (2 URL; noindex mimo sitemap: –; robots.txt s řádkem Sitemap)

Doba běhu: 14 min 18 s (build 0 min 4 s, měření stránek 5 min 50 s, probe 8 min 16 s)

**NEPROŠLO** (3)

- /: Perf 81 < 90
- /: TBT 764 ms > rozpočet 150 ms
- /en/: TBT 191 ms > rozpočet 150 ms
