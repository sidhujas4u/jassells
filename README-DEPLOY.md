# jassells.ca deploy package — prepared 2026-12-24, NOT deployed, DNS untouched

Exact approved draft (2026-12-24 evening: personal socials FB sunny.sidhu.188,
IG @sidhujassey, LinkedIn jas-sidhu-786157162, X @JasseySidhu, TikTok search
"Jas Sidhu Real Estate" — exact TikTok @handle still needed; clear precon
images, cleaned BPH covers, hidden QR, CRM/landing-ready) + SEO head/schema
injected invisibly. No design change.

## Included
- index.html + assets/ (155 project covers, Jas photos, IDX preview)
- worker.js: apex→www 301; 20 legit old URLs 301 to new sections;
  150 spam URLs 410 Gone; /value?code=… hidden QR routing (code preserved);
  /property/<slug> + /lp/<slug> routing; /admin locked 401 noindex;
  /api/turnstile-verify (needs TURNSTILE_SECRET secret, never in chat)
- wrangler.toml (Workers + assets, name jassells), robots.txt, sitemap.xml
- redirect-map.csv (source map)
- MLS IDX: auto-loads live in-page only on jassells.ca/www (domain-locked);
  /search-listing/ 301 → /#mls
- Backoffice: #backoffice hidden from traffic in draft; public /admin locked.
  Decap/GitHub admin + Worker/KV CRM storage = post-launch step, not live yet.

## ⚠️ Flags before/at launch (browser/Jas steps, generic agent cannot)
1. HubSpot: DONE 2026-12-28 — dedicated JasSells form
   a046c988-55bc-420b-8e5c-730b3dda9e14, portal 7505274, tagged by source.
   Keep jassells.ca + www in HubSpot Tracking → Additional site domains.
2. Tawk: DONE 2026-12-28 — dedicated JasSells property
   6b326c553ec5754440a8c088/1kaufebu5 with pre-chat questions.
3. Turnstile: add jassells.ca hostname to existing widget, site key in
   config, secret via Worker secret only; then enable verify URL.
4. TikTok exact @handle to replace search link.
5. Agency DNS export still needed (MX/SPF/DKIM/DMARC) BEFORE nameserver
   switch so email recreated in Cloudflare. Do not switch without it.

## Step 1 for Jas (one step)
GitHub: create repo `sidhujas4u/jassells` (empty, no README), then add it
to fine-grained token "Muse Site Uploads New" (Contents read/write).
Say "Done" — Muse pushes package, then Cloudflare Workers project
`jassells` connect repo, test on workers.dev, THEN add jassells.ca zone
in Cloudflare (sidhujas4u account) to get the two nameservers for agency.
Nameservers cannot be known until zone created in his Cloudflare account
(browser step) — do not reuse jassellsprecon erin/ruben.

## Sequence after Step 1
2. Push files → Cloudflare Workers deploy → verify workers.dev (mobile,
   carousel, socials, calculators disclaimer, lead gate, QR /value?code=
   hidden on normal load, /admin 401, spam URL 410, legit 301).
3. HubSpot own form + tracking domains + TEST lead; Tawk own property.
4. Cloudflare: Add site jassells.ca → import/recreate DNS from agency
   export (email records exact) → note 2 assigned nameservers.
5. Send agency ONLY those 2 nameservers; they replace NS, nothing else.
6. After propagation: attach jassells.ca + www custom domains to Worker,
   delete conflicting old A/NS records only as shown, verify root+www 200,
   MLS IDX live in-page, forms/Tawk/WhatsApp, redirects/410 live.
7. Search Console verify + sitemap submit; agency disables WordPress,
   keeps backup 30 days.

## Project-count rule (Jas, 2026-12-26)
Whenever projects are added/removed, update the project-count number everywhere in the same deploy: meta/OG/Twitter descriptions, schema, hero/FAQ/gate wording, city-page browse-all links, and sitemap. Visible counts marked `data-project-count` (and stat counters) auto-update from projects.json/PROJECTS.length; static meta/schema cannot, so change those numbers manually to match. Current count: 155.

## All-websites update rule (Jas, 2026-12-28)
From now on, whenever projects are added/removed or project data/counts
change, update ALL FOUR websites in the same go — builderspropertyhub.ca,
preconstructiondeals.ca, jassellsprecon.ca and jassells.ca — including
count wording everywhere and each sitemap, then deploy and verify all four
live. Do not update only some sites unless Jas explicitly scopes it to
specific site(s) for that batch. (Brand separation still applies: each
site keeps its own branding, forms, chat and gate style.)

## Cover image rule — no logos/signs (Jas, 2026-12-28)
Project cover images must be simple plain images only: NO realtor/brokerage
logos or signs (incl. REALTOR® "R" logo, brokerage watermarks/names),
no builder/project marketing posters, names or price text baked in.
Audit every new cover (corners + bottom watermark) before adding; crop or
replace with a plain image/placeholder if any logo/sign/text appears.
Apply on all four websites in the same go.

## Anonymous lead-form funnel tracking (Jas, 2026-12-30)
Counts only — NO partial personal-info capture. Events: `view` (lead form
became visible / gate opened), `started` (first real field input),
`submitted` (HubSpot submissions API returned OK — not just a click).
Deduped per browser session per page+form+project. Stored as aggregate
counters by date (America/Toronto) / site / event / form / page / project
slug in Cloudflare KV (`FUNNEL_KV`, bound in the jassells Worker, which
hosts the shared endpoint `POST https://www.jassells.ca/api/funnel`;
site is derived from the Origin allowlist of the 4 sites + www).
No name/phone/email/IP/user-agent/fingerprint is sent or stored.
Snippet marker: `jas-funnel-v20261230` (app.js + calculators.html on the
3 brand sites; inline in index.html on jassellsprecon.ca and jassells.ca).
Report: `GET https://www.jassells.ca/api/funnel/report?days=7` with header
`X-Funnel-Key` — key is NOT in any repo; Muse keeps it in the private
local file `~/workspace/cloudflare-site/funnel-private/report-key.txt`
(worker stores only its SHA-256). Jas: just ask Muse "form funnel report
last 7 days" for view/started/submitted + drop-off per site.
Limits: ad-blockers/privacy browsers may block beacons; counts are
directional, and a session that submits then starts again counts once.

## Quick Links + filter counts rule (Jas, 2027-01-01)
Footer Quick Links (Projects by City / City Deals) show live project counts
per major city and per type, matching the city/type filter dropdown counts
exactly (e.g. All cities (155), Toronto (12), Townhouse (65)). Both are
computed in JS from the same project data (projects.json on the 3 brand
sites, PROJECTS on jassells.ca; marker jas-quick-links-v20270101), so they
auto-update together whenever projects are added/removed — in the same
all-four-websites deploy, verify Quick Links + dropdown counts still match
on all 4 sites (root + www, mobile). Major cities = cities with 2+ projects
plus Barrie, busiest first; cities with a dedicated city page link there,
others link to the filtered browse view. If a new city reaches 2+ projects
it appears automatically; add a dedicated city page only as a separate SEO
decision. Brand separation still applies (own label/links per site).
