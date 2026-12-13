# Performance — до/після
Дата 2026-12-13. Baseline: production, Cloudflare Browser Rendering, Chromium, cacheTTL=0 для API; 3 окремі навігації на кожен тип/пристрій, waitUntil load + 2500ms, без штучного вимкнення intro/JS. Mobile: 390×844 DPR2; desktop: 1440×900 DPR1. Дані лабораторні без мережевого/CPU throttling, CLS — сума buffered layout-shift без recent input у вікні вимірювання (не офіційна польова CLS session window); LCP — останній buffered candidate у цьому вікні. Transfer — сума Resource Timing transferSize (без HTML і з обмеженнями cross-origin), не загальна вага сайту. INP не вимірювався. Не Lighthouse, не CrUX.

| Маршрут | Mobile LCP ms | Desktop LCP ms | Mobile TTFB ms | Desktop TTFB ms | Mobile CLS | Desktop CLS | Mobile bytes | Desktop bytes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| / | 428 | 380 | 162 | 74 | .00019 | .00102 | 921569 | 1045240 |
| /about | 460 | 368 | 134 | 107 | .00019 | 0 | 827253 | 846433 |
| /services | 328 | 392 | 102 | 76 | .00019 | .00204 | 578506 | 629957 |
| /cases | 2436 | 352 | 150 | 69 | .00019 | 0 | 653477 | 719932 |
| /sites | 2644 | 1316 | 120 | 109 | .00019 | .25500 | 789470 | 841922 |
| /team | 380 | 384 | 118 | 106 | .00019 | .00147 | 491334 | 559102 |
| /cases/aris-limassol | 352 | 352 | 130 | 77 | .00019 | .00824 | 437091 | 503629 |

У всіх 42 зразках viewport і scrollWidth збігались. Це не повний тест горизонтального overflow при взаємодії. /sites desktop layout shift attribution: 0.25500217 на 804.4ms, ref-orbit-stage змінюється x86.39/y115/w1267.22/h785 → x0/y0/w1440/h900; pts-king-anchor x86.4/y115/w1267.22/h190 → x453.6/y121.5/w532.8/h657. Причина — grid SSR → fullscreen live class. 
Mobile LCP samples /cases 2536/456/2436; /sites 2644/2676/404; desktop /sites 1328/340/1316. Варіативність суттєва, не екстраполювати.

## Внесено в optimization branch
- Стабільна pre-hydration геометрія /sites, fallback grid без JS/reduced motion/невдалої ініціалізації; збережено анімації й WebGL.
- Активний case logo та початкова картка gallery отримують eager/high, інші lazy.
- Responsive hero: 480/768/1200 WebP, original 1662px збережено; генерація sharp quality 88 при build, не міняємо source.
- Lazy і async decoding для work-media та діалогу, критичний hero не lazy.
- Перенесено Google Fonts @import у head link + preconnect; ті самі family/weights.
- RibbonModel не викликає draw/request у прихованій вкладці, відновлює rendering після visibilitychange.
- Окремий browser audit script і CI; no-JS/reduced-motion smoke.

## After
Не виміряно: branch не розгорнуто, перший CI run 49107525819 failure, job logs недоступні (404 BlobNotFound), причина не встановлена. Потрібні успішні build/typecheck, screenshots і 3 повтори в ідентичних умовах. Не порівнювати production Cloudflare baseline з local GitHub runner як apples-to-apples; для delta використовувати той самий runner і baseline SHA, або однакові Cloudflare staging умови. Lighthouse desktop 95–100/mobile 90–100 — цілі, не досягнуті/доведені. Field LCP/CLS/INP p75 та CrUX невідомі. INP ≤200ms — ціль; Lighthouse TBT не є INP.
 
## Наступні вимірювання
Bundle analyzer: gzip/br розміри per route, shared Three.js/GSAP; network waterfall; long tasks, CPU/GPU та пам'ять на реальних слабких phones; visual diff при 390/768/1440; AVIF vs WebP quality/bytes без зміни source; локальні WOFF2 з підтвердженими ліцензіями/кирилицею; staging load test RPS/p50/p95/errors/CPU/cache, без production stress. 

## PageSpeed Insights — окремий baseline від 13.12.2026 14:27:13 GMT+2
Наданий власником PDF, 16 сторінок, homepage mobile. Lighthouse 13.7.0, Moto G Power, slow 4G, cold navigation. Performance 69, Accessibility 92, Best Practices 100, SEO 100, Agentic browsing 1/2; FCP 1.7s, LCP 1.9s, TBT 1290ms, CLS .001, SI 5.7s. Field data unavailable. Це інша методологія, не порівнювати безпосередньо з unthrottled baseline вище. Lighthouse SEO 100 не доводить наявність canonical/sitemap чи ранжування.
 
Пріоритет P1 — TBT: main thread 4.5s (Other 2509ms, script evaluation 1212ms, style/layout 566ms, parsing/compilation 155ms, rendering 63ms), 5 long tasks, 6 non-composited animations. Forced reflow зазначений у minified chunks; точний module-level attribution потребує trace/source maps. Filmstrip демонструє intro на кількох кадрах; live 3D та intro — кандидати для profiling, не доведена єдина причина TBT. 
P2 — render blocking 760ms (CSS 39.9KiB, Google Fonts CSS 750ms у відповідному audit); existing branch preconnect, а повне локальне font hosting після перевірки ліцензій, subsets і візуального QA.
P2 — image savings estimate 407.3KiB (не фактичний результат): cases-statue-fast.jpg 165.0, sites-portal-art.webp 64.4, DO LASER 40.9, COZY 28.2, 811 DENTAL 24.7, RESET 24.6, ANNSAVI 22.3, THE CAMP 15.9, REALTIKA 12.5, ARIS 8.7. Зауваження: PSI показує суперечливі dimensions для artwork; build uses intrinsic source metadata, не reported display sizes.
P3 — unused CSS 14KiB, unused JS 36KiB, legacy JS 11KiB; не видаляти runtime polyfills або класи GSAP без trace. Accessibility: prohibited ARIA, insufficient contrast; agentic accessibility tree malformed. У PDF проблемні елементи згорнуті, exact selectors невідомі. Security notes informational, не пройдено security audit.

### Додатковий patch
- Lazy-load RibbonModel from OpeningIntro and SharedKing; keep 3D and scene transition. Це code splitting, не гарантує нижчий TBT під час першого intro.
- Setup GSAP for homepage PortfolioDiptych and Storytelling only near viewport; visible SSR content preserved.
- Responsive WebP artwork and lossless logo variants generated at build; original artwork/logos unchanged, intrinsic logo dimensions and srcset.
- Remove prohibited accessible name from strong metric, keep visually hidden stable accessible value; name generic carousel/metrics groups using appropriate roles.
- Next: verify build, Lighthouse 3 cold runs same mobile settings, obtain full JSON trace for reflow, exact accessibility selectors and contrast; desktop visual regression + 3D transition/intro on slow 4G. No merge/deploy, after scores unknown.
