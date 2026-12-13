# PTS SEO Command Center
Private route: /admin. No public menu entry. Cloudflare D1 binding SEO_DB. Migration migrations/0001_seo_center.sql; apply before deploying if creating another environment.
 
## Account setup
The first owner invitation is inserted directly in D1 as a SHA-256 digest. The plaintext code is never in Git. Use the one-time code supplied separately; expires 48 hours after creation. Open /admin, choose the invitation option, enter email/name and a unique password of at least 14 characters. Owner can invite editors/viewers, revoke access, change roles; invitations expire after 48h. All APIs check roles, origin, HTTP-only Secure SameSite Strict session cookies, authentication attempts are rate-limited. Sessions expire after 12 hours; changing password revokes previous sessions. Passwords use salted PBKDF2-SHA256 (100,000 iterations, Workers compatibility limit). D1 stores session/invite hashes. No anonymous account registration. Reset/recovery requires administrator D1 maintenance; no email delivery configured. Do not disclose the bootstrap code or put it in source.
 
## GSC
Enable Search Console API in Google Cloud. Add service account email as a user of the exact Search Console property. Cloudflare Worker pts → Settings → Variables and Secrets:
- GSC_SERVICE_ACCOUNT_JSON (secret, full JSON credential)
- GSC_SITE_URL (exact property identifier, URL-prefix including trailing slash, or sc-domain:... if verified)
- ADMIN_ORIGIN (optional, defaults to https://pts.oleksandr9german.workers.dev; must match browser URL and audit target)
 
Manual sync supports 7/28/90 days plus preceding comparable period. End date is PT date minus 3 days; final data only. Aggregates from dimensionless request, not sum of query rows. Query/page grouping paginated 500 rows per request, capped at 1,000 per query/page group and 1,500 query/page pairs. Capped groups clearly labeled; Google may return only top rows. Opportunities are heuristics, not guarantees; missing rows not treated as zero. No data fabricated. URL inspection uses official API. No automatic content publishing, no automatic request indexing, no fake SEO score. 
 
## Scope
- Overview, daily trend, comparison, query/page tables with filtering/pagination/export.
- Quick wins, Low CTR, Content decay, Emerging, Ranking growth, Cannibalization, commercial/informational intent heuristic.
- Technical HTTP/HTML audit on known public paths, robots, sitemap, per-path history; no full JS crawl or Lighthouse.
- Official URL Inspection once credentials supplied.
- Persistent tasks (status, priority, due date, assignment), team roles, activity, sync history, CSV export.
- Protected APIs and noindex admin route, no public link, no marketing content modifications.
 
## Outstanding / QA
Manual refresh only; no Cron, Telegram, GA4, PageSpeed API or password reset mail in this release. API data depends on verified Google credentials. Audit requests use production origin with global_fetch_strictly_public enabled; verify public self-fetch on the deployed Worker. The admin limits current tasks to 1000 and historical sync list to 60. No production admin credentials or GSC data in source. Verify build, bootstrap, authenticated mutations, viewer restrictions, noindex, no public layout regression and mobile UI before claiming end-to-end completion.
