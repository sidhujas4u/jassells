// jassells.ca Worker: redirects, 410 spam, hidden QR, locked backoffice, assets
const LEGIT={"/aboutus": "/#about", "/services": "/#commercial", "/selling": "/#evaluation", "/buying": "/#mls", "/testimonials": "/#testimonials", "/contact-us": "/#contact", "/schedule-call": "/#contact", "/search-listing": "/#mls", "/calculator_one": "/#calculators", "/calculator_three": "/#calculators", "/calculator_four": "/#calculators", "/mortgage-calculator": "/#calculators", "/mortgage-refinance-calculator": "/#calculators", "/news": "/#blog", "/preconstruction": "/#precon", "/privacy-policy": "/#privacy", "/selling-your-property": "/#blog", "/rental-options-in-gta": "/#blog", "/new-mortgage-rules-effects": "/#blog", "/are-you-looking-to-buy-your-1st-home-or-looking-to-upsize-downsize-from-your-existing-property": "/#blog"};
const SPAM=new Set(["/397745-2", "/397746-2", "/397747-2", "/397748-2", "/397749-2", "/397750-2", "/397752-2", "/aprovecha-los-bonos-de-plinko-casino-como-maximizar-tus-pagos-en-cop", "/apuestas-mundial-de-futbol-2026-como-elegir-la-casa-de-apuestas-ideal-para-ti", "/argentina-vs-egypt-betting-analysis-world-cup-2026", "/auszahlungsleitfaden-fur-linebet-casino-so-ziehen-sie-ihre-gewinne-schnell-ab", "/aviatrix-app-download-fast-and-safe-access-to-rewarding-gameplay", "/beleef-de-opwinding-van-video-slots-bij-bigclash-casino-wat-je-moet-weten", "/best-jeton-casino-minimum-deposit-casino-uk", "/beste-casinos-ohne-verifizierung-so-sichern-sie-sich-hohe-boni-und-schnelle-auszahlungen", "/beste-goksites-nederland-2026-ontdek-de-meest-lucratieve-bonussen-voor-spelers", "/beste-online-casino-nederland-speel-veilig-met-ksa-licentie-en-ideal", "/beste-online-casinos-ohne-lugas-im-test-die-besten-bonusangebote-fur-deutsche-spieler-2026", "/bet-on-world-cup-final-today-navigate-the-best-odds-and-features-available", "/betadonis-casino-hur-du-enkelt-gor-insattningar-och-uttag-utan-krangel", "/betnaro-official-site-discover-secure-access-and-exciting-bonuses-for-2026", "/betser-casino-parhaat-bonusmahdollisuudet-ja-suositut-pelit", "/bigclash-casino-come-la-chat-dal-vivo-migliora-la-tua-esperienza-di-gioco-in", "/bitreels-casino-so-maximieren-sie-ihren-willkommensbonus-2026", "/blood-moon-casino-latest-bonuses-and-promotions-2026-uk", "/bozioi-betarin-dar-casino-pinco-nasli-navi-5000-slot", "/canli-kazino-tcrubsi-pin-up-casino-da-real-vaxt-ylnc", "/casibom-resmi-sitesi-guvenli-erisim-ve-bonus-avantajlariyla-oyun-keyfi", "/casino-alpha-500-de-jocuri-captivante-si-cum-sa-te-bucuri-de-ele", "/casino-mobile-come-giocare-in-sicurezza-e-senza-interruzioni", "/casino-non-aams-online-2026-come-scegliere-il-gioco-giusto-per-te", "/casino-non-aams-online-2026-esplora-i-giochi-piu-sicuri-e-divertenti-per-i", "/casino-non-aams-online-2026-le-piattaforme-sicure-e-i-bonus-che-ogni-giocatore", "/casino-pinco-betarin-slotoro-va-bozigari-dar-advali-zinda-kashf-kuned", "/casino-superace-mobile-gaming-fast-spins-and-winning-combinations-on-the-go", "/chicken-road-game-rtp-insights-understanding-your-odds-for-a-rewarding-casino-experience", "/cobra-casino-i-2026-fa-mest-ut-av-din-velkomstbonus", "/cobra-casino-i-2026-fa-mest-ut-av-din-velkomstbonus-2", "/comment-choisir-un-casino-en-ligne-securite-des-paiements-et-protection-des-joueurs", "/como-acceder-a-brasil-vs-japon-guia-rapida-para-el-mundial-2026", "/como-comenzar-a-apostar-en-hondubet-pasos-sencillos-para-nuevos-jugadores", "/como-comenzar-a-jugar-en-savaspin-casino-espana-guia-para-nuevos-usuarios", "/como-empezar-a-jugar-en-gana778-pasos-sencillos-para-nuevos-usuarios", "/como-jogar-no-slots-hopper-seu-guia-pratico-para-iniciantes", "/coolbet-metodos-de-pago-seguros-y-rapidos-para-tus-juegos-favoritos", "/coronavirus-disease-2019", "/coronavirus-disease-2019-2", "/coronavirus-disease-2019-3", "/crypto-casino-canada-app-review-play-on-the-go-with-instant-access-and-great", "/de-beste-strategieen-voor-veilig-betalen-bij-beste-online-casino-zonder-cruks-in-2026", "/depositi-e-ritiri-facili-il-futuro-dei-pagamenti-nei-casino-online", "/descubre-el-pronostico-del-partido-quien-es-el-favorito-en-paraguay-vs-francia", "/die-besten-boni-bei-beste-wettanbieter-ohne-oasis-wie-sie-maximalen-wert-aus-ihren", "/dive-into-the-pirate-themed-crash-slot-experience-at-100hp-gaming-tips-for-players-in", "/dragonia-casino-decouvrez-l-application-mobile-pour-des-jeux-en-direct", "/dynaaminen-volatiliteetti-ja-bgaming-mita-se-tarkoittaa-pelaajille", "/energycasino-im-jahr-2026-entdecken-sie-die-besten-slots-und-tischspiele", "/entenda-as-melhores-odds-disponiveis-um-guia-para-apostar-em-canada-e-marrocos-na", "/essential-tips-for-fast-and-secure-payments-at-online-casinos", "/experience-fast-payouts-a-deep-dive-into-payment-methods-at-morospin-casino", "/explorando-los-bonos-en-rabona-casino-maximiza-tus-ganancias-en-2026", "/explore-the-best-of-neosurf-casino-australia-top-online-games-and-rewarding-promotions-for", "/explore-the-official-access-to-online-pokies-nz-your-gateway-to-real-money-gaming", "/exploring-rewarding-promotions-at-online-casinos-what-to-expect-this-year", "/fast-and-secure-payouts-at-dreamz-casino-everything-you-need-to-know", "/fast-deposits-and-withdrawals-at-pinup-your-guide-to-secure-transactions", "/fast-withdrawal-options-at-pocketwin-casino-uk-your-guide-to-smooth-cashouts", "/giocare-in-movimento-recensione-dell-app-mobile-del-casino-online", "/golisimo-mobile-app-so-spielen-sie-bequem-von-unterwegs", "/guia-do-betspin-casino-como-garantir-saques-rapidos-e-eficientes", "/hoe-begin-je-met-spelen-op-ringospincasino-be-com-een-stap-voor-stap-gids-voor-beginners", "/how-to-get-started-at-neosurf-casino-australia-2026-your-step-by-step-guide", "/how-to-kickstart-your-gaming-adventure-at-ucobet-a-beginner-s-guide", "/how-to-kickstart-your-gaming-adventure-at-ucobet-a-beginner-s-guide-2", "/join-the-fun-at-crypto-casino-canada-where-provably-fair-games-meet-instant-payout", "/kak-vybrat-sloty-v-pin-up-sovety-dlya-uspeshnoy-igry", "/kak-vybrat-vyigryshnye-igry-v-pin-up-casino-sovety-dlya-igrokov", "/luchshie-stavki-na-pinco-kak-vybrat-vygodnye-optsii", "/mastering-withdrawals-at-real-slots-money-fast-and-secure-payout-options", "/maximize-your-experience-with-the-best-football-betting-sites-a-focus-on-world-cup", "/mega-casino-en-2026-juegos-destacados-y-estrategias-para-ganar", "/meilleurs-sites-de-paris-les-jeux-de-casino-a-ne-pas-manquer-pendant", "/melbet-skachat", "/mobilspel-pa-barz-casino-spela-dina-favoritspel-var-som-helst", "/mojabet-apk-guide-des-promotions-et-bonus-pour-maximiser-vos-gains-en-2026", "/mond-casino-slovenija-vse-kar-morate-vedeti-o-varnih-placilih-in-bonusih", "/mount-gold-casino-die-besten-zahlungsmethoden-fur-schnelle-abhebungen", "/non-gamstop-bingo", "/noruega-vs-inglaterra-descubra-as-melhores-promocoes-e-bonus-para-apostadores-em-2026", "/obzor-pinco-casino-luchshie-populyarnye-sloty-i-zhivye-stoly-dlya-igrokov", "/odporucania-pre-novych-hracov-ako-zacat-s-le-fisherman-od-hacksaw-gaming", "/pengu-sports-betting-insights-understanding-chz-and-erc-20-token-advantages", "/pin-ap-bystroe-poluchenie-vyigryshey-i-udobstvo-mobilnogo-prilozheniya", "/pin-ap-kazino-chto-nuzhno-znat-o-bonusakh-i-aktsiyakh-dlya-novykh-igrokov", "/pin-up-casino-features-exciting-slots-and-games-to-explore-in-2026", "/pin-up-kazino-resmi-saytqa-kiru-zhane-oyynga-dayyndyq", "/pinco-casino-on-android-and-ios-seamless-access-to-exciting-gameplay", "/pinco-casino-tolboriyn-ayuulguy-baydal-khurdan-arguud-bolon-khereglegchiyn-khamgaalalt", "/pinco-casino-vash-gid-po-bonusam-i-aktsiyam-v-2026-godu", "/pinco-kazino-kak-bystro-vyvesti-dengi-i-ne-poteryat-ikh", "/pinco-kazinonun-koopsuzduk-zhana-akcha-aluu-ykmalary-tuuraluu-maalymat", "/pinco-rsmi-sayti-thluksiz-giris-bonuslar-v-surtli-oyun", "/pinko-casino-da-ilk-para-yatirma-bonusu-nasil-alirsiniz", "/pinko-casino-mobil-ttbiqi-harada-v-nec-oynamaq-olar", "/pinup-mobil-ttbiqi-harada-v-nec-oynamaq-mumkundur", "/pinup-rsmi-sayti-thluksiz-giris-v-mukafatlardan-yararlanma", "/play-smart-safe-payments-and-speedy-withdrawals-at-payid-casinos-pokies", "/pledoo-online-kaszino-kezdoknek-lepesrol-lepesre-a-jatek-vilagaba", "/por-que-o-casino-online-e-a-escolha-dos-jogadores-revisao-honesta-e-pros", "/prediccion-del-marcador-en-2026-estrategias-para-apostar-en-paraguay-vs-francia", "/promo-aktsii-v-pin-up-kz-igrat-v-kazino-onlayn-chto-zhdat-v-2026-godu", "/puntit-casino-aloita-pelimatkasi-ja-hyodynna-huikeat-bonukset", "/rockwin-casino-bonuses-in-2026-discover-the-best-ways-to-maximize-your-rewards", "/royal-stars-casino-en-anmeldelse-af-dets-slots-og-live-casino-oplevelser", "/safe-profitable-bitcoin-sportsbook-strategies-world-cup-2026", "/sikkerhet-frst-betalingsmetoder-og-uttak-pa-yaacasino", "/slik-sikrer-bob-casino-dine-innskudd-trygt-spill-med-raske-uttak", "/snel-geld-opnemen-bij-dice-den-casino-betrouwbare-methoden-en-tips", "/spinaro-slot-jatekok-a-legjobb-nyerogepek-es-strategiak-2026-ban", "/stavki-na-sport-v-pin-up-sovety-dlya-umnykh-igrokov", "/stavki-onlayn-na-kazino-bonusy-i-aktsii-kotorye-nelzya-upustit", "/steg-for-steg-guide-till-insattningar-och-uttag-pa-oshi-casino-sverige", "/step-by-step-guide-to-placing-your-first-live-bet-on-11winner-sports", "/super-ace-game-demo-play-a-safe-way-to-practice-and-perfect-your-skills", "/the-advantages-of-betting-on-funpari-o-zbekiston-why-players-are-choosing-this-platform", "/the-allure-of-chicken-road-slots-why-they-re-a-must-try-at-the-casino", "/the-rise-of-aviator-game-in-india-why-its-the-go-to-choice-for-real", "/the-ultimate-guide-to-casino-features-for-crypto-betting-enhance-your-gameplay-now", "/top-live-dealer-experiences-at-pin-up-casino-what-to-expect-when-you-play", "/transforme-suas-apostas-previsoes-para-franca-vs-marrocos-em-2026", "/transformez-vos-paris-grace-aux-statistiques-cles-sur-portugal-vs-espagne", "/unlock-the-best-betting-odds-for-norway-vs-england-at-world-cup-2026-your", "/unlocking-high-rtp-at-inout-games-your-path-to-exciting-gameplay", "/unlocking-neosurf-casino-australia-bonuses-in-2026-tips-for-australian-players", "/unlocking-the-best-of-pin-up-casino-a-comprehensive-review-of-gaming-options", "/unveiling-the-best-betting-sites-uk-2026-expert-insights-on-payouts-and-promotions", "/vad-du-behover-veta-om-casino-och-betalningssakerhet-2026", "/vegas-lounge-casino-sa-maximerar-du-dina-bonusar-och-vinster", "/verborgene-vorteile-beste-casinos-ohne-verifizierung-und-ihre-attraktiven-limits", "/what-makes-goldex-casino-stand-out-in-2026-a-look-at-games-and-payment", "/what-to-expect-from-dbbet-somalia-s-live-dealer-section-real-time-gaming-excitement", "/what-to-know-about-payments-and-withdrawals-at-a-trusted-casino", "/what-to-look-for-in-online-casino-promotions-making-the-most-of-your-rewards", "/why-fifa-2026-betting-is-thriving-exploring-the-best-betting-sites-and-casino-features", "/why-players-love-pinco-casino-canada-a-look-into-live-gaming-and-player-privacy", "/wie-sie-ihre-einzahlungen-im-ahti-games-casino-schnell-und-sicher-tatigen", "/winz-nederland-s-live-casino-waar-plezier-en-winst-samenkomen", "/world-cup-2026-analyse-des-cotes-de-pari-pour-colombie-ou-ghana", "/your-ultimate-guide-to-real-money-gambling-at-neosurf-casino-australia-in-2026", "/zolobet-en-2026-explorez-les-machines-a-sous-les-plus-captivantes"]);
// ---- Anonymous lead-form funnel counters (Jas, 2026-12-30) ----
// Counts ONLY: form view / started typing / HubSpot-accepted submit.
// No names, phone, email, IP, user-agent or fingerprint is stored.
// Site is derived from the Origin header (allowlist), never trusted from body.
const FUNNEL_ORIGINS = {
  "https://builderspropertyhub.ca": "builderspropertyhub.ca",
  "https://www.builderspropertyhub.ca": "builderspropertyhub.ca",
  "https://preconstructiondeals.ca": "preconstructiondeals.ca",
  "https://www.preconstructiondeals.ca": "preconstructiondeals.ca",
  "https://jassellsprecon.ca": "jassellsprecon.ca",
  "https://www.jassellsprecon.ca": "jassellsprecon.ca",
  "https://jassells.ca": "jassells.ca",
  "https://www.jassells.ca": "jassells.ca",
  "https://builders-property-hub.sidhujas4u.workers.dev": "builderspropertyhub.ca",
  "https://preconstuction-deals.sidhujas4u.workers.dev": "preconstructiondeals.ca",
  "https://jassellsprecon.sidhujas4u.workers.dev": "jassellsprecon.ca",
  "https://jassells.sidhujas4u.workers.dev": "jassells.ca"
};
// SHA-256 of the report key. The key itself lives only in Muse's private
// local file (~/workspace/cloudflare-site/funnel-private/report-key.txt).
const FUNNEL_REPORT_KEY_HASH = "2769f6ea603cb5cc29c424463b93f5cb6015d1157e0d5b6c94469b39d029b354";
function funnelClean(v, max) {
  v = String(v == null ? "" : v).toLowerCase().replace(/[^a-z0-9._\/-]/g, "").slice(0, max || 80);
  return v || "-";
}
function funnelDateToronto(d) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(d || new Date());
}
async function funnelSha256(s) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}
async function handleFunnel(req, env, u) {
  const origin = req.headers.get("Origin") || "";
  const site = FUNNEL_ORIGINS[origin];
  const cors = site ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin" } : {};
  if (req.method === "OPTIONS") {
    if (!site) return new Response(null, { status: 403 });
    return new Response(null, { status: 204, headers: Object.assign({}, cors, {
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Funnel-Key",
      "Access-Control-Max-Age": "86400" }) });
  }
  if (!env.FUNNEL_KV) return Response.json({ error: "funnel storage not configured" }, { status: 503, headers: cors });
  if (u.pathname === "/api/funnel/report" && req.method === "GET") {
    const key = req.headers.get("X-Funnel-Key") || "";
    if (!key || (await funnelSha256(key)) !== FUNNEL_REPORT_KEY_HASH)
      return Response.json({ error: "unauthorized" }, { status: 401, headers: cors });
    const days = Math.min(90, Math.max(1, parseInt(u.searchParams.get("days") || "7", 10) || 7));
    const dates = [];
    for (let i = days - 1; i >= 0; i--) dates.push(funnelDateToronto(new Date(Date.now() - i * 86400000)));
    const rows = [], totals = {};
    for (const date of dates) {
      let cursor;
      do {
        const page = await env.FUNNEL_KV.list({ prefix: "c|" + date + "|", cursor });
        for (const k of page.keys) {
          const n = parseInt((await env.FUNNEL_KV.get(k.name)) || "0", 10) || 0;
          const parts = k.name.split("|"); // c|date|site|event|form|page|project
          rows.push({ date: parts[1], site: parts[2], event: parts[3], form: parts[4], page: parts[5], project: parts[6], count: n });
          const tk = parts[2] + "|" + parts[3];
          totals[tk] = (totals[tk] || 0) + n;
        }
        cursor = page.list_complete ? null : page.cursor;
      } while (cursor);
    }
    const bySite = {};
    for (const siteName of ["builderspropertyhub.ca", "preconstructiondeals.ca", "jassellsprecon.ca", "jassells.ca"]) {
      const view = totals[siteName + "|view"] || 0, started = totals[siteName + "|started"] || 0, submitted = totals[siteName + "|submitted"] || 0;
      bySite[siteName] = { view, started, submitted,
        startRatePct: view ? Math.round(started / view * 1000) / 10 : null,
        submitOfStartedPct: started ? Math.round(submitted / started * 1000) / 10 : null,
        startedNotSubmitted: Math.max(0, started - submitted) };
    }
    return Response.json({ days, from: dates[0], to: dates[dates.length - 1], timezone: "America/Toronto", bySite, rows },
      { headers: Object.assign({}, cors, { "Cache-Control": "no-store" }) });
  }
  if (u.pathname !== "/api/funnel" || req.method !== "POST")
    return Response.json({ error: "not found" }, { status: 404, headers: cors });
  if (!site) return Response.json({ error: "origin not allowed" }, { status: 403 });
  let body = {};
  try { body = JSON.parse(await req.text()); } catch (e) { return Response.json({ error: "bad json" }, { status: 400, headers: cors }); }
  const event = String(body.event || "");
  if (["view", "started", "submitted", "whatsapp_click"].indexOf(event) === -1)
    return Response.json({ error: "bad event" }, { status: 400, headers: cors });
  const key = ["c", funnelDateToronto(), site, event,
    funnelClean(body.form, 40), funnelClean(body.page, 80), funnelClean(body.project, 80)].join("|");
  const cur = parseInt((await env.FUNNEL_KV.get(key)) || "0", 10) || 0;
  await env.FUNNEL_KV.put(key, String(cur + 1));
  return new Response(null, { status: 204, headers: cors });
}
export default {async fetch(req,env){
 const u=new URL(req.url); let p=u.pathname;
 if(u.hostname==="jassells.ca") return Response.redirect("https://www.jassells.ca"+p+u.search,301);
 const norm=p.length>1?p.replace(/\/+$/,""):p;
 if(SPAM.has(norm)||SPAM.has(norm+"/")) return new Response("Gone",{status:410,headers:{"X-Robots-Tag":"noindex"}});
 if(LEGIT[norm]) return Response.redirect(new URL(LEGIT[norm],u.origin),301);
 if(p==="/value"||p==="/value/") { const t=new URL("/",u.origin); t.search=u.search; if(!t.searchParams.get("code")) t.searchParams.set("code",""); return env.ASSETS.fetch(new Request(t,req)); }
 if(p.startsWith("/property/")||p.startsWith("/lp/")) { const slug=p.split("/")[2]; const t=new URL("/",u.origin); t.hash=(p.startsWith("/lp/")?"lp/":"property/")+slug; return env.ASSETS.fetch(new Request(t,req)); }
 if(p==="/admin"||p.startsWith("/admin/")) return new Response("Admin locked. Decap/GitHub login setup required before enabling.",{status:401,headers:{"X-Robots-Tag":"noindex, nofollow"}});
 if(p==="/api/turnstile-verify"&&req.method==="POST"){ if(!env.TURNSTILE_SECRET) return Response.json({error:"not configured"},{status:500}); const b=await req.json().catch(()=>({})); const f=new FormData(); f.append("secret",env.TURNSTILE_SECRET); f.append("response",String(b.token||"")); const r=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:f}); const o=await r.json().catch(()=>({})); return Response.json({ok:!!o.success},{status:o.success?200:403}); }
 if(p==="/api/funnel"||p==="/api/funnel/report") return handleFunnel(req,env,u);
 return env.ASSETS.fetch(req);
}};
