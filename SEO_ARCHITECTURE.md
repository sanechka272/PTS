# SEO Architecture & 90-day roadmap
Дата 2026-12-13. Джерело бізнес-моделі: прочитаний Google Doc "PTS Cooperation — Додаток №1 до КП | Канали залучення клієнтів". 12 каналів = 9 paid + 1 organic + 2 retention. Meta = Facebook + Instagram, Google = Search + YouTube + PMax, SEO/GEO = один commercial channel. ChatGPT Ads тільки після перевірки доступу/GEO, не змішувати з organic AI search. Комерційна ціна з КП не публікується без погодження.
 
## Наявна архітектура
/ → /services (performance, web, analytics, strategy) → /cases (8 case routes) → /about#contact. /sites — portfolio, /team — довіра. /credits та legacy REALTIKA redirect, secret arcade noindex. Немає окремих service URLs. Немає підтвердженої багатомовності. 14 canonical, нові URL не створені без demand validation. 
## Потенційні тематичні кластери
- Performance: Meta, Google, TikTok, Telegram Ads, X, Snapchat, LinkedIn, Reddit, ChatGPT Ads. SEO/GEO та retention (Telegram-розсилки, email) мають окремі інтенти, не змішувати.
- Web: corporate, landing, e-commerce, quiz, funnels, digital products, CRM, webhook, automation, bots. SaaS, консалтинг та дизайн окремо лише з підтвердженим scope.
- SEO: technical/local/international/audit/GEO як розділи основної сторінки або окремі URL тільки при різних SERP.
- Analytics/CRO: GA4/GTM, attribution, A/B, conversion optimization. Strategy: audits, planning, creative/video, UI/UX.
- Industry hypotheses: clinics/dental/beauty, real estate/developers/cottages, tourism/camps, sports. Прив'язувати кейси RESET/811/ANNSAVI/DO LASER, REALTIKA/COZY, THE CAMP, ARIS відповідно. E-commerce/B2B — підтвердити бізнес-експертизу, не вигадувати кейси. 
- Усі URL hypotheses — SEO_KEYWORD_MAP.md. Не створювати doorway pages, масові міста, thin pages. Не робити механічних перекладів. 
## 90 днів
| Період | Завдання | Пріоритет | Складність | Залежність / acceptance |
|---|---|---|---|---|
| 1–10 | QA і технічна SEO база, preview noindex, sitemap, canonical, CLS | P1 | M | green CI, visual diff, 14 canonical 200, 308/404, schema valid |
| 1–15 | GSC/GA4/GTM доступ, CrUX, UTM + consent | P1 | M | підтверджені property/IDs; baseline clicks/impressions/leads, не fake |
| 10–30 | Keyword/SERP дослідження 12 каналів та technology; map commercial/informational | P1 | H | GSC/Keyword Planner/Ahrefs/Serpstat, реальні volume/KD, SERP competitors, GEO |
| 15–30 | Поглибити кейси й перелінковку, погодити expert proof | P1 | M | 8 схвалених кейсів, джерела, без NDA |
| 31–45 | Валідувати/реалізувати 3–5 пріоритетних service pages (не за кількістю) | P1 | H | самостійні інтенти, content briefs, UX approval, contextual links |
| 45–60 | Ніші та expert content, pricing після погодження | P2 | H | demand + expertise, unique content, CTA, indexing checks |
| 61–75 | Власні research, порівняння, авторство, GEO, brand citations | P2 | H | factual evidence, Google/Search Console, AI referral segmentation |
| 75–90 | White-hat Digital PR, конкурентні gaps, CRO, повторна оптимізація | P2 | H | реальні згадки, conversions, baseline vs after, не гарантувати позиції |
 
## Competitive intelligence
Окремо PPC/performance, SEO/GEO, B2B, retention, web/digital products, analytics/CRO, design/strategy. На кожен валідований cluster: 10 результатів Google у підтвердженому GEO, URL/intent, title/H1, service scope, cases, CTA, pricing, link graph, backlink metrics тільки якщо доступні. Не копіювати. Фактичний SERP/volume/KD аудит ще не виконано; без даних немає рейтингу конкурентів.
 
## Release gate
Підтвердити canonical домен (поточний Worker), перевірити старий Worker, продумати custom domain перед SEO інвестицією; rollback до 4a008df08ef167fd756bce7cd77bce2d8018291c. CI build/typecheck/browser/SEO, raw status, visual regression, Lighthouse medians та field CWV окремо, staging load test, перевірка конфіденційності, власник схвалює merge і deploy окремо. Поки що жодного production deployment/merge з optimization branch.
