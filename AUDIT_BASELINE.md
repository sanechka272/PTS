# PTS Cooperation — AUDIT BASELINE
Дата: 2026-12-13. Початковий Git commit: 4a008df08ef167fd756bce7cd77bce2d8018291c. Гілка optimization/technical-seo-performance-v2. Production не змінено. Cloudflare Workers service: pts; production origin https://pts.oleksandr9german.workers.dev. Custom domains для pts/pts-cooperation не знайдені в списку Workers Domains. Preview enabled. Production deployment version ba5dace1-8677-4e96-823a-d7b0b64bd21f (2026-12-13); відповідність Git SHA не доведена. Старий Worker pts-cooperation також відкривається й має інший title, без HTML noindex; його HTTP headers/індексацію окремо перевірити перед рішенням про redirect/noindex. Не вимикати без погодження.

## Метод
Інвентар Git tree (323 записи, 19 144 348 байтів public-ресурсів до генерації build assets), перевірка вихідного коду, читання конфігурації Cloudflare, Cloudflare Browser Rendering: усі 14 публічних маршрутів без JS, 5 службових/редиректних перевірок; JS включено для вимірювання семи типів сторінок. HTTP статуси браузерний content endpoint не повертає; sitemap відображає 404 page, але raw HTTP статус не встановлений. Усі 14 сторінок мають title, description, один H1, alt-атрибути усіх img, внутрішні посилання; жодна не має canonical, OG або JSON-LD. Це факти про отриманий DOM, не доказ індексації.
 
| Маршрут | H1 | Символів HTML | img |
|---|---|---:|---:|
| / | Перетворюємо компанії на лідерів ринку | 48644 | 22 |
| /about | Стратегічне мислення. Системні рішення. | 40381 | 5 |
| /services | Комплексні digital-рішення | 31802 | 5 |
| /cases | Кейси | 23178 | 11 |
| /sites | Наші сайти — PTS Cooperation | 33681 | 23 |
| /team | Команда PTS | 23305 | 5 |
| /cases/the-camp | THE CAMP | 42796 | 11 |
| /cases/reset-clinic | RESET CLINIC | 42404 | 11 |
| /cases/do-laser | DO LASER & MASSAGE | 33326 | 5 |
| /cases/aris-limassol | ARIS LIMASSOL | 29622 | 5 |
| /cases/annsavi-clinic | ANNSAVI CLINIC | 30609 | 5 |
| /cases/811-dental-service | 811 DENTAL SERVICE | 29773 | 5 |
| /cases/cyprus-real-estate | REALTIKA | 30696 | 5 |
| /cases/cottage-town | COZY COTTAGE | 29822 | 5 |

/robots.txt: отримано Cloudflare managed Content Signals коментарі, Sitemap directive не виявлено. /sitemap.xml: 404 UI, noindex. /credits та /cases/realtika: браузер досяг цільових сторінок, статус редиректу не встановлено. /next-move-404: noindex,nofollow. /cases/not-a-real-case: noindex, без H1 у отриманому DOM; raw status не встановлено. Контакти: /about#contact, не окремий URL. Вебпортфоліо: зовнішні сайти; /api/portfolio-frame/[slug] — технічний GET endpoint, не індексувати. Усі опубліковані кейси доступні з каталогу й головної, немає виявлених orphan pages серед 14. Зовнішні URL, JS-взаємодії та fragment targets не повністю протестовані.

## Технічна архітектура
Next.js 15.5 App Router + React 19 + TypeScript, SSG/SSR HTML і client hydration; generateStaticParams для кейсів. GSAP/ScrollTrigger, Three.js, WebGL; OpenNext + Wrangler Workers Static Assets, nodejs_compat. Немає app-level sitemap/robots/SEO config у базовому SHA, немає lockfile в tree (відтворюваність build — P2). /services лише одна сторінка, 4 секції; підпослуг немає. Публічні галереї вже мають WebP/PNG/JPEG. Великий аудіофайл 3 622 496 B, preload=none і запуск після взаємодії — зберегти. Найбільші committed JPEG: cases-statue-hq.jpg 459338 B, mineralna-vata-detail.jpg 299101 B, pts-hero-hq.jpg 274032 B. app/globals.css 79498 B source, інші CSS — окремі route styles. Це розміри вихідних файлів, не network bundles. Зовнішні Inter/Oswald Google Fonts через CSS @import; font-display swap, WOFF2/subsets фактичної відповіді не виміряно.

## Реєстр проблем і критерії
| ID | Рівень | Причина / вплив | Рішення та перевірка |
|---|---|---|---|
| SEO-01 | P1 | Немає sitemap, robots directive | Автоматичні routes, 14 canonical; перевірити HTTP/XML |
| SEO-02 | P1 | Canonical/OG/schema відсутні на 14/14 | Центральна конфігурація, SSR тести, валідатор schema |
| SEO-03 | P1 | Старий worker і активні preview; потенційні дублікати | X-Robots-Tag на новій гілці, окреме погодження старого worker; перевірити host headers |
| SEO-04 | P2 | REALTIKA legacy URL, невідомі status | 308 в next.config, dynamicParams=false; HTTP тест |
| SEO-05 | P1 | /services описує лише частину 12 каналів | Актуалізація існуючої секції, keyword map без doorway; browser review |
| SEO-06 | P2 | Case title лише бренд, немає тематичних зв'язків | Case metadata + посилання на релевантні секції послуг; перевірити HTML |
| PERF-01 | P1 | /sites desktop CLS 0.255, hydration змінює stage/king геометрію | Pre-paint layout reservation, no-JS fallback; повторний CLS і screenshot |
| PERF-02 | P1 | /sites mobile median LCP 2644ms, /cases 2436ms | Пріоритет видимих зображень, перевірка intro і WebGL; не видаляти анімації |
| PERF-03 | P2 | Full-width hero один ресурс, @import шрифти | Responsive WebP, preconnect/link, lazy work media; порівняти bytes і quality |
| PERF-04 | P2 | WebGL / GSAP у persistent layout | Уникати render у hidden tabs; bundle analysis і long tasks перед code splitting |
| CF-01 | P2 | Cache hit/headers/CPU/RPS невиміряні | Read-only dashboard/analytics, staging load test; no blanket caching |
| SEC-01 | P2 | Security header policy у source відсутня | nosniff, strict-origin-when-cross-origin; CSP тільки після iframe/audio audit |
| SEC-02 | P2 | API запитує дозволені зовнішні сайти, rate limits не підтверджені | Перевірити redirects, timeout, abuse limits; не кешувати приватне |
| ANA-01 | P1 | Немає підтверджених GA4/GTM/GSC tracking IDs і CRM/form route | Аудит consent/атрибуції, підключення тільки підтверджених ID; не рахувати Telegram click як lead |
| QA-01 | P1 | CI була налаштована лише на feat/sites-award; старі asserts (20 проектів, старий arcade) | Оновлена verification гілки; реальний pass потрібен до merge |

P0 блокуючих production помилок не доведено. P1 — високий вплив, P2 — середній, P3 — backlog. Google Search Console через GSC Wizard недоступний (subscription_required), дані не вигадуються. Деталі замірів — PERFORMANCE_REPORT.md. Візуальна регресія/повний accessibility audit/білд/польові CWV/безпека та Cloudflare CPU не завершені. 
