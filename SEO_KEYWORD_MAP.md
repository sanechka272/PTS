# Keyword-to-URL map — draft hypotheses
Дата 2026-12-13. Не підтверджене семантичне ядро: частотність, KD, SERP, CPC і попит НЕ виміряні (GSC Wizard subscription_required; Keyword Planner/Ahrefs/Serpstat не отримано). Мова UK, країни підлягають погодженню. Усі candidate URL — гіпотези, не створені. Єдиний primary intent на canonical URL; не створювати дублі. P1 = перша хвиля перевірки, не доказ попиту.
 
| Primary keyword / cluster | Secondary intent | Поточна canonical/anchor | Candidate URL (після валідації) | Relevant cases/доказ |
|---|---|---|---|---|
| performance маркетинг | маркетингова агенція, digital marketing, лідогенерація | /services#performance | /services/performance-marketing | всі 8 |
| Meta Ads | таргетована реклама, Facebook, Instagram, CPL | /services#performance | /services/meta-ads | DO LASER, REALTIKA |
| Google Ads | контекстна реклама, Google Search, YouTube, PMax | /services#performance | /services/google-ads | ARIS, 811 DENTAL |
| TikTok Ads | реклама TikTok, відео | /services#performance | /services/tiktok-ads | не приписувати кейси без даних |
| Telegram Ads | реклама в Telegram, sponsored messages | /services#performance | /services/telegram-ads | підтверджений кейс не встановлено |
| X Ads | реклама Twitter/X | /services#performance | /services/x-ads | не встановлено |
| Snapchat Ads | реклама Snapchat, vertical video | /services#performance | /services/snapchat-ads | не встановлено |
| LinkedIn Ads | B2B лідогенерація, Lead Gen Forms | /services#performance | /services/linkedin-ads | не встановлено |
| Reddit Ads | реклама Reddit, нішеві спільноти | /services#performance | /services/reddit-ads | не встановлено |
| ChatGPT Ads | реклама в ChatGPT, eligibility/GEO | /services#performance | /services/chatgpt-ads | не встановлено, умовна доступність |
| SEO просування | технічне SEO, SEO аудит, GEO, AI visibility | /services#performance | /services/seo; /services/geo якщо окремий intent | RESET, THE CAMP |
| Telegram розсилки | реактивація, боти, CRM | /services#performance | /services/telegram-marketing | не встановлено |
| email маркетинг | email automation, повторні продажі | /services#performance | /services/email-marketing | не встановлено |
| розробка сайтів | корпоративний сайт, лендинг, e-commerce | /services#web | /services/web-development | /sites, THE CAMP |
| розробка квізів | sales funnels, lead form | /services#web | /services/quiz-development | THE CAMP, DO LASER |
| CRM інтеграція | webhook, автоматизація | /services#web | /services/crm-integration | тільки підтверджений scope |
| аналітика та CRO | GA4, GTM, A/B, attribution | /services#analytics | /services/analytics | лише підтверджена експертиза |
| digital стратегія | аудит маркетингу, медіаплан, consulting | /services#strategy | /services/marketing-strategy | стратегія в 8 кейсах |
| креативний дизайн | рекламні креативи, UI/UX, відео | /services | /services/creative-design | підтвердити окремий commercial offer |
 
Інтент таблиці переважно commercial/transactional. Інформаційні запити "що таке", "як працює", "як вимірювати" — підтримувальні експертні матеріали, не дублювати service pages. Navigational/branded — /, /about, /team, /cases + конкретні бренди, /sites.
 
## Кейси — поточні canonical
| URL | Primary / secondary | Пріоритет | H1 |
|---|---|---|---|
| /cases/the-camp | кейс маркетингу дитячого табору / сайт, SEO, воронки | P1 | THE CAMP |
| /cases/do-laser | кейс реклами beauty / Meta Ads, лідогенерація | P1 | DO LASER & MASSAGE |
| /cases/reset-clinic | кейс маркетингу клініки / SEO, digital | P1 | RESET CLINIC |
| /cases/aris-limassol | спортивний маркетинг / Google Ads, квитки | P1 | ARIS LIMASSOL |
| /cases/annsavi-clinic | beauty marketing / міжнародна лідогенерація | P1 | ANNSAVI CLINIC |
| /cases/811-dental-service | маркетинг стоматології / локальний PPC | P1 | 811 DENTAL SERVICE |
| /cases/cyprus-real-estate | кейс маркетингу нерухомості / Meta Ads | P1 | REALTIKA |
| /cases/cottage-town | кейс маркетингу забудовника / лідогенерація | P1 | COZY COTTAGE |
 
Metadata формуються в lib/seo.ts з назв/категорій/описів, H1 погоджені, не переписуються. Existing кейс структуру: завдання, стратегія, реалізація, результати, gallery якщо є, CTA та links. Не змінювати метрики без першоджерела. 
## План контенту на кожну валідовану landing
Title: [назва послуги] — [змістовна перевага] | PTS Cooperation; Description: конкретний scope + audience + CTA (унікально, без гарантій); H1 — один і погоджений; H2/H3: для кого, як працює, склад робіт, методика KPI, підтверджені кейси, FAQ реальних запитань, CTA на /about#contact. Service + BreadcrumbList за наявності visible content; натуральні anchors, не link farms. 
Розділяти Facebook/Instagram, Google Search/YouTube/PMax, SEO/Technical SEO/Audit, GA4/GTM і CRM/bots тільки якщо SERP та комерційна експертиза доводять різний intent. Pricing keywords (ціна реклами, вартість SEO, вартість PPC) — окремі блоки після підтвердження цін, не автоматичні landing pages.
