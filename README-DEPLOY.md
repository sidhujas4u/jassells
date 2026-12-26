# jassells.ca deploy package — prepared 2026-12-24, NOT deployed, DNS untouched

Exact approved draft (2026-12-24 evening: personal socials FB sunny.sidhu.188,
IG @sidhujassey, LinkedIn jas-sidhu-786157162, X @JasseySidhu, TikTok search
"Jas Sidhu Real Estate" — exact TikTok @handle still needed; clear precon
images, cleaned BPH covers, hidden QR, CRM/landing-ready) + SEO head/schema
injected invisibly. No design change.

## Included
- index.html + assets/ (90 project covers, Jas photos, IDX preview)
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
1. HubSpot: draft still uses BPH form 77e7d9a8… portal 7505274 tagged by
   source. Own jassells form recommended (brands separate) + add jassells.ca
   + www to HubSpot Tracking → Additional site domains, TEST lead verify.
2. Tawk: draft still BPH property 69cfb59c…. Create own "Jas Sidhu /
   JasSells.ca" Tawk property + pre-chat questions, swap embed (1 line).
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
Whenever projects are added/removed, update the project-count number everywhere in the same deploy: meta/OG/Twitter descriptions, schema, hero/FAQ/gate wording, city-page browse-all links, and sitemap. Visible counts marked `data-project-count` (and stat counters) auto-update from projects.json/PROJECTS.length; static meta/schema cannot, so change those numbers manually to match. Current count: 90.
