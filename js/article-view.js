/* David Gist Media - Story page (CNN-style news layout).
   One script for the Homepage, Sport and Yoruba story pages. Set window.DGA_SITE = "home" | "sport" | "yoruba" first.
   The look is controlled by the Site Builder "Article" tab (per site, per device) through DGA.css(). */
(function () {
  "use strict";
  var SITE = window.DGA_SITE || "home";
  var DEF = { layout: "cnn", bodyfont: "serif", bodysize: 19, lineh: 1.65, bar: "bar", titlesize: "l", hero: "natural", share: "rail", upnext: true, popular: true, avatar: true, progress: false, adslot: "", adafter: 2 };
  var SERIF = '"Source Serif 4",Georgia,"Times New Roman",serif';

  /* ---------------- styles ---------------- */
  var STATIC = [
    ".ax{max-width:var(--dgt-w,1300px);margin:0 auto;padding:18px 20px 0;font-family:var(--font)}",
    ".ax a{color:inherit;text-decoration:none}",
    ".ax-back{display:inline-block;margin:0 0 14px;font-size:.85rem;font-weight:700;color:var(--muted)}.ax-back:hover{color:var(--ink)}",
    ".ax-kick{margin:0 0 12px;font-size:.72rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}",
    ".ax-titlewrap{margin:0 0 14px}.ax-title{margin:0;font-weight:800;line-height:1.12;letter-spacing:-.01em;color:var(--ink)}",
    ".ax-when{display:inline-flex;align-items:center;gap:4px;border:0;background:none;padding:0;font:700 .72rem var(--font);letter-spacing:.04em;text-transform:uppercase;color:var(--ink);cursor:pointer}.ax-when svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}.ax-when.open svg{transform:rotate(180deg)}",
    ".ax-whendet{margin:8px 0 0;font-size:.82rem;line-height:1.55;color:var(--muted)}",
    ".ax-by{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;margin:14px 0 18px;font-size:.95rem;color:var(--ink)}",
    ".ax-av{position:relative;flex:0 0 34px;width:34px;height:34px;border-radius:50%;overflow:hidden;background:var(--card);border:1px solid var(--line)}.ax-av .ini{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;font-size:.68rem;color:var(--muted)}.ax-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%}",
    ".ax-nm{font-weight:600;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px}.ax-nm:hover{color:var(--red)}.ax-by .nm{display:inline-flex;align-items:center}",
    ".vbadge{display:inline-block;width:.95em;height:.95em;margin-left:.25em;vertical-align:-.14em;flex:none}",
    ".ax-hero{margin:0 0 4px}.ax-hero img{display:block;width:100%;height:auto;border-radius:var(--dgt-r,6px)}",
    ".ax-vid{position:relative;margin:0 0 6px;border-radius:var(--dgt-r,6px);overflow:hidden;background:#000;aspect-ratio:16/9}.ax-vid iframe,.ax-vid video{position:absolute;inset:0;width:100%;height:100%;border:0}",
    ".ax-cap{margin:10px 0 18px;font-family:var(--ax-body,Georgia,serif);font-size:.82rem;line-height:1.45;color:var(--muted)}.ax-cap em{font-style:italic}",
    ".ax-share{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0 0 18px}.ax-share a,.ax-share button{width:38px;height:38px;display:grid;place-items:center;border:0;background:transparent;color:var(--ink);border-radius:50%;font-size:1rem;cursor:pointer;padding:0}.ax-share a:hover,.ax-share button:hover{background:var(--card)}",
    ".ax-text figure{margin:22px 0}.ax-text figure img{display:block;width:100%;height:auto;border-radius:var(--dgt-r,6px)}.ax-text p{margin:0 0 1.15em;color:var(--ink)}",
    ".ax-ad{margin:26px 0;text-align:center;min-height:90px}.ax-ad span{display:block;margin-bottom:8px;font-size:.66rem;letter-spacing:.14em;color:var(--muted)}",
    ".ax-rail{display:none}.ax-rail .ax-h{font-size:1.1rem}",
    ".engage-row{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 26px}.engage-btn{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--ink);font-family:var(--font);font-size:.88rem;font-weight:700;cursor:pointer}.engage-btn:hover{background:var(--card);border-color:var(--muted)}.engage-btn.liked{background:var(--dg-accent);border-color:var(--dg-accent);color:var(--dgt-on,#fff)}.engage-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
    ".comments-section{margin:0 0 10px}.comments-section h3{display:flex;align-items:center;gap:10px;margin:0 0 16px;font-size:1.25rem;font-weight:800}.comments-section h3::before{content:'';width:5px;height:1.15em;background:var(--dg-accent)}",
    ".comment-gate{border:1px solid var(--line);border-radius:10px;padding:18px;margin:0 0 20px;background:var(--card)}.comment-gate p{margin:0 0 12px;color:var(--muted);font-size:.95rem}.comment-gate p strong{color:var(--ink);font-size:1.05rem}.comment-gate a.engage-btn{display:inline-flex;align-items:center}",
    ".comment-form{display:flex;flex-direction:column;gap:10px;margin:0 0 22px}.comment-form input,.comment-form textarea{width:100%;padding:11px 14px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font-family:var(--font);font-size:1rem}.comment-form textarea{min-height:100px;resize:vertical}.comment-form .engage-btn{align-self:flex-start}",
    ".comment-as{margin:0;color:var(--muted);font-size:.92rem}.comment-as a{text-decoration:underline;text-underline-offset:3px}.cstatus{margin:0;font-size:.88rem;color:var(--muted)}.cstatus.error{color:var(--red)}",
    ".comment-item{padding:16px 0;border-top:1px solid var(--line)}.comment-item:first-child{border-top:0}.comment-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:0 0 6px}.comment-head .meta{font-size:.8rem;color:var(--muted)}.comment-item p{margin:0;font-size:1rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}",
    ".vh{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}",
    ".ax-more{display:flex;flex-direction:column;gap:34px;margin:36px 0 20px;padding-top:26px;border-top:1px solid var(--line)}.ax-up{min-width:0}",
    ".ax-h{margin:0 0 14px;font-size:1.2rem;font-weight:800;color:var(--ink)}",
    ".ax-upgrid{display:flex;flex-direction:column}",
    ".ax-un{display:grid;grid-template-columns:34% minmax(0,1fr);gap:0 14px;padding:14px 0;border-top:1px solid var(--line);align-items:start}.ax-un:first-child{border-top:0;padding-top:0}",
    ".ax-un .im img,.ax-un .im .noimg{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--dgt-r,6px);background:var(--card)}",
    ".ax-unt{display:block;font-size:1rem;font-weight:600;line-height:1.28;color:var(--ink)}.ax-unm{display:block;margin-top:6px;font-size:.66rem;letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}.ax-un:hover .ax-unt{text-decoration:underline}",
    ".ax-pl{list-style:none;margin:0;padding:0;counter-reset:pl}.ax-pl li{counter-increment:pl;display:flex;gap:14px;padding:13px 0;border-top:1px solid var(--line);align-items:flex-start}.ax-pl li:first-child{border-top:0;padding-top:0}.ax-pl li::before{content:counter(pl);flex:0 0 1.1em;font-weight:700;font-size:1rem;color:var(--muted)}.ax-pl a{font-size:.95rem;line-height:1.3;font-weight:500;color:var(--ink)}.ax-pl a:hover{text-decoration:underline}",
    "#ax-prog{position:fixed;top:0;left:0;height:4px;width:0;background:var(--dg-accent);z-index:300;display:none}",
    ".sp-empty{padding:60px 10px;text-align:center;color:var(--muted)}",
    "@media(min-width:900px){.ax{padding-top:26px}.ax-more{flex-direction:row;gap:48px;align-items:flex-start}.ax-up{flex:1 1 0}.ax-pop{flex:0 0 340px}.ax-upgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 22px}.ax-un{display:block;padding:0;border:0}.ax-un:first-child{padding-top:0}.ax-un .im{display:block;margin-bottom:10px}.ax-un .im img,.ax-un .im .noimg{aspect-ratio:16/10}}"
  ].join("\n");

  /* the part of the look that the Site Builder can change */
  function css(art) {
    var a = {}, k;
    for (k in DEF) a[k] = DEF[k];
    for (k in (art || {})) if (art[k] !== undefined && art[k] !== "") a[k] = art[k];
    var L = ["cnn", "centered", "sidebar", "simple"].indexOf(a.layout) > -1 ? a.layout : "cnn";
    var bs = Math.max(15, Math.min(26, Number(a.bodysize) || 19)), lh = [1.5, 1.65, 1.8].indexOf(Number(a.lineh)) > -1 ? Number(a.lineh) : 1.65;
    var TS = { m: "clamp(1.55rem,4.4vw,2.1rem)", l: "clamp(1.8rem,5.4vw,3rem)", xl: "clamp(2.1rem,6.6vw,3.7rem)" }[a.titlesize] || "clamp(1.8rem,5.4vw,3rem)";
    var o = [];
    o.push(".ax{--ax-body:" + (a.bodyfont === "theme" ? "var(--font)" : SERIF) + "}");
    o.push(".ax-title{font-size:" + TS + "}");
    o.push(".ax-text p{font-family:var(--ax-body);font-size:" + (bs / 16) + "rem;line-height:" + lh + "}");
    if (a.bar === "bar" && L !== "centered") o.push(".ax-titlewrap{border-left:6px solid var(--dg-accent);padding-left:14px}@media(min-width:900px){.ax-titlewrap{border-left-width:8px;padding-left:20px}}");
    else if (a.bar === "bar") o.push(".ax-titlewrap::before{content:'';display:block;width:64px;height:6px;background:var(--dg-accent);margin:0 auto 14px}");
    else if (a.bar === "under") o.push(".ax-titlewrap{padding-bottom:14px;border-bottom:5px solid var(--dg-accent)}");
    if (a.hero === "wide") o.push(".ax-hero img{aspect-ratio:16/9;object-fit:cover}");
    if (a.share === "hidden") o.push(".ax-share{display:none}");
    if (!a.upnext) o.push(".ax-up{display:none}");
    if (!a.popular) o.push(".ax-pop,.ax-rail-pop{display:none!important}");
    if (!a.upnext && (!a.popular || L === "sidebar")) o.push(".ax-more{display:none}");
    if (!a.avatar) o.push(".ax-av{display:none}");
    o.push("#ax-prog{display:" + (a.progress ? "block" : "none") + "}");
    var rail = a.share === "rail";
    if (L === "cnn") {
      o.push("@media(min-width:900px){" +
        ".ax-wrap{display:grid;grid-template-columns:minmax(0,1fr) 330px;column-gap:44px;align-items:start}.ax-wrap.noad{grid-template-columns:minmax(0,1020px);justify-content:center}" +
        ".ax-rail{display:block;position:sticky;top:20px}.ax-rail-pop{display:none}.ax-wrap.noad .ax-rail{display:none}" +
        ".ax-main{grid-template-columns:minmax(0,1fr) minmax(0,660px);column-gap:26px;grid-template-areas:" + (rail || a.share === "hidden" ? "'head head' 'hero hero' '. cap' 'share text' '. engage' '. comments'" : "'head head' 'hero hero' '. cap' '. share' '. text' '. engage' '. comments'") + "}" +
        (rail ? ".ax-share{margin:4px 0 0;align-self:start}" : "") + "}");
    } else if (L === "centered") {
      o.push(".ax-head{text-align:center;max-width:900px;margin:0 auto;width:100%}.ax-by{justify-content:center}" +
        "@media(min-width:900px){.ax-main{max-width:1000px;margin:0 auto}.ax-cap,.ax-share,.ax-text,.ax-engage,.ax-comments{max-width:700px;margin-left:auto;margin-right:auto;width:100%}.ax-share{justify-content:center}}");
    } else if (L === "sidebar") {
      o.push("@media(min-width:900px){.ax-wrap{display:grid;grid-template-columns:minmax(0,1fr) 340px;column-gap:44px;align-items:start}.ax-rail{display:block;position:sticky;top:20px}.ax-rail-pop{display:block}.ax-pop{display:none}.ax-cap,.ax-text{max-width:720px}}");
    } else {
      o.push(".ax{max-width:860px!important}@media(min-width:900px){.ax-upgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.ax-more{flex-direction:column}.ax-pop{flex:none}}");
    }
    /* base structure (phone first) */
    o.unshift(".ax-wrap{display:block}.ax-main{display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:'head' 'hero' 'cap' 'share' 'text' 'engage' 'comments';min-width:0}.ax-head{grid-area:head}.ax-hero,.ax-vids{grid-area:hero}.ax-cap{grid-area:cap}.ax-share{grid-area:share}.ax-text{grid-area:text}.ax-engage{grid-area:engage}.ax-comments{grid-area:comments}");
    return o.join("\n");
  }
  window.DGA = { DEF: DEF, css: css, site: SITE };

  function addStyle(id, text) { var s = document.getElementById(id) || document.createElement("style"); s.id = id; s.textContent = text; document.head.appendChild(s); }
  addStyle("ax-static", STATIC);
  addStyle("ax-base", css(null));
  var fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700&display=swap"; document.head.appendChild(fl);

  /* ---------------- words for each site ---------------- */
  var EN = { loading: "Loading story...", noslug: "No story specified.", off: "Stories are not available right now.", nf: "That story couldn't be found. It may have been removed.", back: "Back to home",
    by: "By", analysis: "Analysis by", opinion: "Opinion by", explainer: "Explainer by", min: "min read", published: "Published", updated: "Updated", like: "Like", share: "Share", comments: "Comments",
    none: "No comments yet. Be the first to say something.", cfail: "Couldn't load comments.", join: "Join the conversation", joint: "Log in or create an account to comment, like stories and manage your profile.", sign: "Sign in or create account",
    as: "Commenting as", change: "Change", nameph: "Your name (shown with your comment)", write: "Write a comment...", post: "Post comment", posting: "Posting...", need: "Please enter the name to show with your comment.",
    again: "Please sign in again to post your comment.", pfail: "Couldn't post your comment. Try again.", lfail: "Couldn't save that. Please try again.", copied: "Link copied to clipboard.",
    up: "Up next", pop: "Most popular", ad: "ADVERTISEMENT", copy: "Copy link", justnow: "Just now", mins: " mins ago", min1: " min ago", hrs: " hrs ago", hr1: " hr ago", days: " days ago", day1: " day ago", fx: "Follow on X" };
  var YO = { loading: "Ń gbé ìròyìn wá...", noslug: "A kò yan ìròyìn kankan.", off: "Àwọn ìròyìn kò sí báyìí.", nf: "A kò rí ìròyìn yìí. Ó ṣeé ṣe kí a ti yọ ọ́ kúrò.", back: "Padà sí ìròyìn Yorùbá",
    by: "Láti ọwọ́", analysis: "Àyẹ̀wò láti ọwọ́", opinion: "Èrò láti ọwọ́", explainer: "Àlàyé láti ọwọ́", min: "ìṣẹ́jú láti kà", published: "A tẹ̀ jáde", updated: "Àtúnṣe", like: "Fẹ́ràn", share: "Pín", comments: "Àwọn Èsì",
    none: "Kò tíì sí èsì. Jẹ́ àkọ́kọ́ láti sọ̀rọ̀.", cfail: "Kò lè gbé àwọn èsì wá.", join: "Darapọ̀ mọ́ ìjíròrò", joint: "Wọlé tàbí ṣí àkántì láti fi èsì sílẹ̀, fẹ́ràn àwọn ìròyìn àti ṣàkóso àkọsílẹ̀ rẹ.", sign: "Wọlé tàbí ṣí àkántì",
    as: "Ò ń fèsì gẹ́gẹ́ bí", change: "Yípadà", nameph: "Orúkọ rẹ (tí yóò hàn pẹ̀lú èsì rẹ)", write: "Kọ èsì rẹ...", post: "Fi èsì ránṣẹ́", posting: "Ń firánṣẹ́...", need: "Jọ̀wọ́ kọ orúkọ tí yóò hàn pẹ̀lú èsì rẹ.",
    again: "Jọ̀wọ́ tún wọlé láti fi èsì rẹ ránṣẹ́.", pfail: "Kò lè fi èsì rẹ ránṣẹ́. Tún gbìyànjú.", lfail: "Kò lè fi pamọ́. Jọ̀wọ́ tún gbìyànjú.", copied: "A ti ṣe ẹ̀dà ìjápọ̀.",
    up: "Èyí tó kàn", pop: "Àwọn tí wọ́n fẹ́ràn jù", ad: "ÌPOLÒWÒ", copy: "Ṣe ẹ̀dà ìjápọ̀", justnow: "Nísinsìnyí", fx: "Tẹ̀lé wa lórí X" };
  var T = SITE === "yoruba" ? YO : EN;

  var HOMECATS = { nigeria: "Nigeria", africa: "Africa", politics: "Politics", business: "Business", markets: "Markets", health: "Health", opinion: "Opinion", entertainment: "Entertainment", sports: "Sport", yoruba: "Yorùbá", technology: "Technology", science: "Science", climate: "Climate", education: "Education", fashion: "Fashion", travel: "Travel", europe: "Europe", world: "World", local: "Local News" };
  var SPORTS = [
    { key: "football", label: "Football", re: /\b(football|soccer|premier league|epl|la liga|serie a|bundesliga|ligue 1|champions league|europa league|fifa|caf|afcon|world cup qualifier|super eagles|super falcons|npfl|striker|midfielder|goalkeeper|transfer window)\b/i },
    { key: "basketball", label: "Basketball", re: /\b(basketball|nba|wnba|fiba|d'?tigers|d.?tigress|dunk)\b/i },
    { key: "athletics", label: "Athletics", re: /\b(athletics|sprint|sprinter|marathon|olympic|olympics|relay|track and field|javelin|long jump|high jump)\b/i },
    { key: "boxing", label: "Boxing & MMA", re: /\b(boxing|boxer|heavyweight|knockout|wbc|wba|ibf|wbo|ufc|mma|wrestling|wwe)\b/i },
    { key: "tennis", label: "Tennis", re: /\b(tennis|wimbledon|grand slam|atp|wta|us open|french open|australian open)\b/i },
    { key: "cricket", label: "Cricket", re: /\b(cricket|ipl|test match|t20)\b/i },
    { key: "rugby", label: "Rugby", re: /\b(rugby)\b/i },
    { key: "motorsport", label: "Motorsport", re: /\b(formula 1|formula one|f1|motogp|grand prix|nascar)\b/i }
  ];
  var YOCATS = { nigeria: "Nàìjíríà", politics: "Ìṣèlú", sports: "Eré Ìdárayá", entertainment: "Eré Ìnàjú", business: "Ìṣòwò", africa: "Áfíríkà", world: "Àgbáyé", health: "Ìlera", education: "Ẹ̀kọ́", technology: "Ìmọ̀ Ẹ̀rọ", culture: "Àṣà", local: "Ìròyìn Àdúgbò" };
  function tagList(a) {
    var t = a.tags;
    if (typeof t === "string") { try { var p = JSON.parse(t); if (Array.isArray(p)) t = p; } catch (e) {} }
    if (typeof t === "string") t = t.split(",");
    return Array.isArray(t) ? t.map(function (x) { return String(x).trim().toLowerCase(); }) : [];
  }
  function kickerOf(a) {
    if (SITE === "sport") {
      var tags = tagList(a), i, j, text = (a.title || "") + " " + (a.excerpt || "");
      for (i = 0; i < SPORTS.length; i++) if (tags.indexOf(SPORTS[i].key) > -1 || tags.indexOf(SPORTS[i].label.toLowerCase()) > -1) return SPORTS[i].label;
      for (j = 0; j < SPORTS.length; j++) if (SPORTS[j].re.test(text)) return SPORTS[j].label;
      return "Sport";
    }
    if (SITE === "yoruba") {
      var tg = tagList(a), k;
      for (k in YOCATS) if (tg.indexOf(k) > -1 || tg.indexOf(YOCATS[k].toLowerCase()) > -1) return YOCATS[k];
      return "Yorùbá";
    }
    return HOMECATS[a.category] || a.category || "News";
  }
  var PAGE = { home: "article.html", sport: "sport-article.html", yoruba: "yoruba-article.html" }[SITE];
  var BACK = { home: "index.html", sport: "sport.html", yoruba: "yoruba.html" }[SITE];
  function scope(q) {
    if (SITE === "sport") return q.eq("category", "sports");
    if (SITE === "yoruba") return q.eq("category", "yoruba");
    return q.not("category", "in", "(sports,yoruba)");
  }

  /* ---------------- helpers ---------------- */
  var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
  var $ = function (id) { return document.getElementById(id); };
  var MAIN = "https://davidgistmedia.onrender.com";
  var OWNER_PHOTO = "Snapchat-1872033241%20(1)_1748345725348.jpg";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function isHttps(u) { return /^https:\/\//i.test(String(u || "")); }
  function words(t) { var m = String(t || "").trim().match(/\S+/g); return m ? m.length : 0; }
  var YO_DAYS_FULL = ["Ọjọ́ Àìkú", "Ọjọ́ Ajé", "Ọjọ́ Ìṣẹ́gun", "Ọjọ́rú", "Ọjọ́bọ̀", "Ọjọ́ Ẹtì", "Ọjọ́ Àbámẹ́ta"], YO_DAYS_SHORT = ["Àìkú", "Ajé", "Ìṣẹ́gun", "Ọjọ́rú", "Ọjọ́bọ̀", "Ẹtì", "Àbámẹ́ta"];
  var YO_MONTHS = ["Ṣẹ́rẹ́", "Èrèlé", "Ẹrẹ́nà", "Ìgbè", "Èbìbì", "Òkúdù", "Agẹmọ", "Ògún", "Owewe", "Ọ̀wàrà", "Bélú", "Ọ̀pẹ̀"];
  function lagosParts(d) {
    var t = new Date(d); if (isNaN(t.getTime())) return null;
    var o = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Lagos", weekday: "short", day: "numeric", month: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).formatToParts(t).forEach(function (x) { o[x.type] = x.value; });
    var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday];
    return { t: t, wd: wd, day: Number(o.day), mon: Number(o.month) - 1, year: Number(o.year), clock: o.hour + ":" + o.minute + " " + (o.dayPeriod || "").toUpperCase() };
  }
  function parts(d) {
    if (SITE === "yoruba") { var p = lagosParts(d); return p ? { t: p.t, day: p.day + " " + YO_MONTHS[p.mon] + " " + p.year, clock: p.clock } : null; }
    var t = new Date(d); if (isNaN(t.getTime())) return null;
    return { t: t, day: t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" }),
      clock: t.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Lagos" }).replace(/am|pm/i, function (m) { return m.toUpperCase(); }) };
  }
  function whenText(d) { var p = parts(d); return p ? p.day + ", " + p.clock : ""; }
  function timeAgo(d) {
    var t = new Date(d); if (isNaN(t.getTime())) return "";
    var ms = Date.now() - t.getTime();
    if (ms < 60000) return T.justnow;
    var mins = Math.floor(ms / 60000);
    if (SITE === "yoruba") {
      if (mins < 60) return "ìṣẹ́jú " + mins + " sẹ́yìn";
      var h = Math.floor(mins / 60); if (h < 24) return "wákàtí " + h + " sẹ́yìn";
      var dy = Math.floor(h / 24); if (dy < 7) return "ọjọ́ " + dy + " sẹ́yìn";
      var yp = parts(t); return yp ? yp.day : "";
    }
    if (mins < 60) return mins + (mins === 1 ? T.min1 : T.mins);
    var hrs = Math.floor(mins / 60); if (hrs < 24) return hrs + (hrs === 1 ? T.hr1 : T.hrs);
    var days = Math.floor(hrs / 24); if (days < 7) return days + (days === 1 ? T.day1 : T.days);
    return parts(t).day;
  }
  function artCfg() { try { var c = window.DGT && window.DGT.current && window.DGT.current(); return (c && c.art) || {}; } catch (e) { return {}; } }

  /* ---------------- badges + avatar ---------------- */
  var badges = {}, badgesLoaded = null;
  function nkey(n) { return String(n || "").trim().toLowerCase(); }
  function loadBadges() {
    if (badgesLoaded) return badgesLoaded;
    badgesLoaded = (async function () { try { var r = await sb.from("verified_authors").select("name,title,kind"); (r.data || []).forEach(function (x) { badges[nkey(x.name)] = x; }); } catch (e) {} })();
    return badgesLoaded;
  }
  function badgeFor(name) {
    var b = badges[nkey(name)]; if (!b) return "";
    var color = b.kind === "owner" ? "#f97316" : "#1d9bf0", pts = [];
    for (var i = 0; i < 48; i++) { var ang = (i / 48) * Math.PI * 2, r = 9.2 + 1.1 * Math.cos(8 * ang); pts.push((12 + r * Math.cos(ang)).toFixed(2) + "," + (12 + r * Math.sin(ang)).toFixed(2)); }
    var t = esc(b.title);
    return '<svg class="vbadge" viewBox="1.5 1.5 21 21" role="img" aria-label="' + t + '"><title>' + t + '</title><polygon points="' + pts.join(" ") + '" fill="' + color + '"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function initialsOf(name) { var p = String(name || "").trim().split(/\s+/).filter(Boolean); return p.length ? (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase() : "DG"; }
  function cleanLike(name) { return String(name || "").trim().replace(/[%_,]/g, " "); }
  async function findAvatar(name) {
    var url = null;
    try { var v = await sb.from("verified_authors").select("avatar_url").ilike("name", cleanLike(name)).limit(1); if (!v.error && v.data && v.data[0] && isHttps(v.data[0].avatar_url)) url = v.data[0].avatar_url; } catch (e) {}
    if (!url) { try { var p = await sb.from("profiles").select("avatar_url").ilike("full_name", cleanLike(name)).limit(1); if (!p.error && p.data && p.data[0] && isHttps(p.data[0].avatar_url)) url = p.data[0].avatar_url; } catch (e) {} }
    if (!url && badges[nkey(name)] && badges[nkey(name)].kind === "owner") url = OWNER_PHOTO;
    return url;
  }
  async function showAvatar(name) {
    var holder = $("by-avatar"); if (!holder) return;
    var url = await findAvatar(name); if (!url) return;
    var img = new Image(); img.alt = ""; img.decoding = "async"; img.onload = function () { holder.appendChild(img); }; img.src = url;
  }

  /* ---------------- media, SEO, share ---------------- */
  function embedUrl(url) {
    try {
      var u = new URL(url);
      if (u.hostname.indexOf("youtu.be") > -1) return "https://www.youtube.com/embed/" + u.pathname.slice(1);
      if (u.hostname.indexOf("youtube.com") > -1) {
        if (u.searchParams.get("v")) return "https://www.youtube.com/embed/" + u.searchParams.get("v");
        var m = u.pathname.match(/\/(shorts|embed|live)\/([\w-]+)/); if (m) return "https://www.youtube.com/embed/" + m[2];
      }
    } catch (e) {}
    return null;
  }
  function videoHtml(u, poster) {
    var yt = embedUrl(u);
    if (yt) return '<div class="ax-vid"><iframe src="' + esc(yt) + '" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
    if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u)) return '<div class="ax-vid"><video controls playsinline preload="metadata"' + (poster ? ' poster="' + esc(poster) + '"' : "") + ' src="' + esc(u) + '"></video></div>';
    return "";
  }
  function setMeta(attr, key, value) {
    if (!value) return;
    var el = document.head.querySelector("meta[" + attr + '="' + key + '"]');
    if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute("content", value);
  }
  var SUFFIX = { home: "", sport: " | Davidgistmedia Sports", yoruba: " | Davidgistmedia Yorùbá" }[SITE];
  function addSeo(a) {
    var plain = (a.content || "").replace(/\s+/g, " ").trim(), desc = (a.excerpt && a.excerpt.trim()) || plain.slice(0, 160);
    if (SITE === "home") { var c = document.createElement("link"); c.rel = "canonical"; c.href = MAIN + "/article.html?slug=" + encodeURIComponent(a.slug); document.head.appendChild(c); }
    setMeta("name", "description", desc); setMeta("property", "og:title", a.title + SUFFIX); setMeta("property", "og:description", desc);
    setMeta("property", "og:type", "article"); setMeta("property", "og:image", a.image_url); setMeta("name", "twitter:card", "summary_large_image");
    var ld = { "@context": "https://schema.org", "@type": "NewsArticle", headline: (a.title || "").slice(0, 110), description: desc, datePublished: a.published_at, dateModified: a.updated_at || a.published_at,
      author: { "@type": "Person", name: a.author || "Davidgistmedia" }, publisher: { "@type": "NewsMediaOrganization", name: "Davidgistmedia", url: MAIN + "/" } };
    if (isHttps(a.image_url)) ld.image = [a.image_url];
    var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld).replace(/</g, "\\u003c"); document.head.appendChild(s);
  }
  function shareUrl(a) { return SITE === "home" ? location.href : location.origin + location.pathname + "?slug=" + encodeURIComponent(a.slug); }
  function shareHtml(a) {
    var url = encodeURIComponent(shareUrl(a)), title = encodeURIComponent(a.title || "");
    return '<div class="ax-share" aria-label="' + esc(T.share) + '">' +
      '<a href="mailto:?subject=' + title + "&body=" + title + "%0A" + url + '" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>' +
      '<button type="button" id="ax-copy" aria-label="' + esc(T.copy) + '"><i class="fa-solid fa-link"></i></button>' +
      '<a href="https://x.com/intent/post?text=' + title + "&url=" + url + '&via=Davidgistmedian" target="_blank" rel="noopener noreferrer" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + url + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>' +
      '<a href="https://wa.me/?text=' + title + "%20" + url + '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
      '<a href="https://t.me/share/url?url=' + url + "&text=" + title + '" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><i class="fa-brands fa-telegram"></i></a></div>';
  }

  /* ---------------- ads (Site Builder > Article > Ads) ---------------- */
  function placeAds() {
    var art = artCfg(), slot = String(art.adslot || "").replace(/\D/g, "");
    [].forEach.call(document.querySelectorAll(".ax-ad"), function (e) { e.remove(); });
    var wrap = $("ax-wrap"); if (wrap) wrap.classList.toggle("noad", !slot);
    if (!slot || !$("article-root")) return;
    var html = '<div class="ax-ad"><span>' + esc(T.ad) + '</span><ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-3106219138870596" data-ad-slot="' + slot + '" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';
    var ps = document.querySelectorAll(".ax-text > p"), n = Math.min(Math.max(1, Number(art.adafter) || 2), ps.length);
    if (ps[n - 1]) ps[n - 1].insertAdjacentHTML("afterend", html);
    var rail = $("ax-rail-ad"); if (rail) rail.innerHTML = html;
    if (!document.querySelector('script[src*="adsbygoogle.js"]')) { var s = document.createElement("script"); s.async = true; s.crossOrigin = "anonymous"; s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3106219138870596"; document.head.appendChild(s); }
    [].forEach.call(document.querySelectorAll("ins.adsbygoogle:not([data-done])"), function (ins) { ins.setAttribute("data-done", "1"); try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {} });
  }
  window.addEventListener("dgt:apply", placeAds);

  /* ---------------- likes ---------------- */
  function getLikedIds() { try { return JSON.parse(localStorage.getItem("dg_liked_v2") || "[]"); } catch (e) { return []; } }
  function setLikedIds(l) { try { localStorage.setItem("dg_liked_v2", JSON.stringify(l)); } catch (e) {} }
  var current = null, likeBusy = false;
  async function handleLike() {
    if (!current || likeBusy) return; likeBusy = true;
    var id = current.id, btn = $("like-btn"), countEl = $("like-count"), ids = getLikedIds(), was = ids.indexOf(id) > -1;
    var before = current.likes || 0, after = was ? Math.max(before - 1, 0) : before + 1;
    btn.classList.toggle("liked", !was); btn.setAttribute("aria-pressed", String(!was)); countEl.textContent = after;
    var failed = false;
    try { var r = await sb.rpc(was ? "decrement_likes" : "increment_likes", { article_id: id }); if (r.error) failed = true; } catch (e) { failed = true; }
    if (failed) { btn.classList.toggle("liked", was); btn.setAttribute("aria-pressed", String(was)); countEl.textContent = before; alert(T.lfail); }
    else { current.likes = after; setLikedIds(was ? ids.filter(function (x) { return x !== id; }) : ids.concat([id])); }
    likeBusy = false;
  }
  function handleShare() {
    if (!current) return; var url = shareUrl(current);
    if (navigator.share) navigator.share({ title: current.title, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { alert(T.copied); });
  }

  /* ---------------- comments ---------------- */
  async function getUser() { try { var r = await sb.auth.getSession(); return r.data && r.data.session ? r.data.session.user : null; } catch (e) { return null; } }
  function savedName(u) { var m = (u && u.user_metadata) || {}; return String(m.full_name || m.name || "").trim(); }
  async function renderCommentBox() {
    var box = $("comment-box"); if (!box) return;
    var user = await getUser();
    if (!user) {
      var next = encodeURIComponent(location.pathname + location.search);
      box.innerHTML = '<div class="comment-gate"><p><strong>' + esc(T.join) + "</strong></p><p>" + esc(T.joint) + '</p><a class="engage-btn" href="profile.html?next=' + next + '">' + esc(T.sign) + "</a></div>";
      return;
    }
    var name = savedName(user);
    box.innerHTML = '<form id="comment-form" class="comment-form"><input id="comment-website" class="vh" name="website" autocomplete="off" tabindex="-1" aria-hidden="true">' +
      (name ? '<p class="comment-as">' + esc(T.as) + " <strong>" + esc(name) + '</strong> &middot; <a href="profile.html">' + esc(T.change) + "</a></p>" : '<input id="comment-name" placeholder="' + esc(T.nameph) + '" maxlength="60" required>') +
      '<textarea id="comment-text" placeholder="' + esc(T.write) + '" required maxlength="1000"></textarea><button class="engage-btn" type="submit" id="comment-submit-btn">' + esc(T.post) + '</button><p class="cstatus" id="comment-status"></p></form>';
    $("comment-form").addEventListener("submit", handleCommentSubmit);
  }
  async function loadComments() {
    var list = $("comments-list");
    var r = await sb.from("comments").select("*").eq("article_id", current.id).order("created_at", { ascending: false });
    $("comments-heading").textContent = T.comments + (r.data && r.data.length ? " (" + r.data.length + ")" : "");
    if (r.error) { list.innerHTML = '<p class="cstatus error">' + esc(T.cfail) + "</p>"; return; }
    if (!r.data || !r.data.length) { list.innerHTML = '<p class="cstatus">' + esc(T.none) + "</p>"; return; }
    list.innerHTML = r.data.map(function (c) { return '<div class="comment-item"><div class="comment-head"><strong>' + esc(c.name || "Anonymous") + '</strong><span class="meta">' + esc(whenText(c.created_at)) + "</span></div><p>" + esc(c.content) + "</p></div>"; }).join("");
  }
  async function handleCommentSubmit(e) {
    e.preventDefault();
    var nameInput = $("comment-name"), textInput = $("comment-text"), honeypot = $("comment-website"), btn = $("comment-submit-btn"), status = $("comment-status");
    if (honeypot && honeypot.value.trim()) { textInput.value = ""; status.textContent = ""; return; }
    var content = textInput.value.trim(); if (!content) return;
    var user = await getUser(); if (!user) { renderCommentBox(); return; }
    var hadName = !!savedName(user), name = savedName(user);
    if (!name) { name = nameInput ? nameInput.value.trim() : ""; if (!name) { status.textContent = T.need; status.className = "cstatus error"; return; } }
    btn.disabled = true; status.textContent = T.posting; status.className = "cstatus";
    if (!hadName) { try { await sb.auth.updateUser({ data: { full_name: name } }); } catch (err) {} }
    var r = await sb.from("comments").insert({ article_id: current.id, user_id: user.id, name: name, content: content });
    btn.disabled = false;
    if (r.error) { var blocked = r.error.code === "42501" || /row-level security|permission/i.test(r.error.message || ""); status.textContent = blocked ? T.again : T.pfail; status.className = "cstatus error"; return; }
    status.textContent = ""; textInput.value = ""; loadComments(); if (!hadName) renderCommentBox();
  }

  /* ---------------- "Up next" and "Most popular" ---------------- */
  async function loadMore() {
    var q = sb.from("articles").select("id,slug,title,image_url,category,likes,published_at,tags").neq("id", current.id).order("published_at", { ascending: false }).limit(40);
    var r; try { r = await scope(q); } catch (e) { return; }
    var rows = (r && r.data || []).filter(function (a) { return a.slug && a.title; });
    var same = rows.filter(function (a) { return a.category === current.category; }), other = rows.filter(function (a) { return a.category !== current.category; });
    var up = same.concat(other).slice(0, 6), pop = rows.slice().sort(function (a, b) { return (b.likes || 0) - (a.likes || 0); }).slice(0, 9), mins = {};
    if (up.length) { try { var c = await sb.from("articles").select("id,content").in("id", up.map(function (a) { return a.id; })); (c.data || []).forEach(function (x) { mins[x.id] = Math.max(1, Math.ceil(words(x.content) / 200)); }); } catch (e) {} }
    var upBox = $("ax-up"), popBox = $("ax-pop"), railPop = $("ax-rail-pop");
    if (upBox) upBox.innerHTML = up.length ? '<h2 class="ax-h">' + esc(T.up) + '</h2><div class="ax-upgrid">' + up.map(function (a) {
      return '<a class="ax-un" href="' + PAGE + "?slug=" + encodeURIComponent(a.slug) + '"><span class="im">' + (a.image_url ? '<img src="' + esc(a.image_url) + '" alt="" loading="lazy" decoding="async">' : '<span class="noimg"></span>') + '</span><span><span class="ax-unt">' + esc(a.title) + "</span>" + (mins[a.id] ? '<span class="ax-unm">' + mins[a.id] + " " + esc(T.min) + "</span>" : "") + "</span></a>";
    }).join("") + "</div>" : "";
    var pl = pop.length ? '<h2 class="ax-h">' + esc(T.pop) + '</h2><ol class="ax-pl">' + pop.map(function (a) { return '<li><a href="' + PAGE + "?slug=" + encodeURIComponent(a.slug) + '">' + esc(a.title) + "</a></li>"; }).join("") + "</ol>" : "";
    if (popBox) popBox.innerHTML = pl; if (railPop) railPop.innerHTML = pl;
  }

  /* ---------------- page chrome (date, menu, night mode) ---------------- */
  function chrome() {
    var today = $("today");
    if (today) {
      var short = window.innerWidth < 600;
      if (SITE === "yoruba") { var p = lagosParts(new Date()); if (p) today.textContent = short ? YO_DAYS_SHORT[p.wd] + ", " + p.day + " " + YO_MONTHS[p.mon] + " " + p.year : YO_DAYS_FULL[p.wd] + ", " + p.day + " Oṣù " + YO_MONTHS[p.mon] + " " + p.year; }
      else today.textContent = new Date().toLocaleDateString("en-NG", short ? { weekday: "short", day: "numeric", month: "short", year: "numeric" } : { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }
    var yr = $("year"); if (yr) yr.textContent = new Date().getFullYear();
    var mb = $("menu-btn"); if (mb) mb.addEventListener("click", function () { var d = $("drawer"); d.hidden = !d.hidden; this.setAttribute("aria-expanded", String(!d.hidden)); });
    var ti = $("theme-icon"), tb = $("theme-toggle-btn");
    var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    function sync() { if (ti) ti.innerHTML = document.documentElement.getAttribute("data-theme") === "dark" ? SUN : MOON; }
    sync();
    if (tb) tb.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") !== "dark";
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"); sync();
      try { localStorage.setItem("dg_theme", dark ? "dark" : "light"); localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    });
  }

  /* ---------------- the story ---------------- */
  var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  async function load() {
    chrome();
    var root = $("article-root"), slug = new URLSearchParams(location.search).get("slug");
    var backLink = '<a class="ax-back" href="' + BACK + '">&larr; ' + esc(T.back) + "</a>";
    if (!slug) { root.innerHTML = backLink + "<p>" + esc(T.noslug) + "</p>"; return; }
    if (!sb) { root.innerHTML = "<p>" + esc(T.off) + "</p>"; return; }
    var res = await Promise.all([sb.from("articles").select("*").eq("slug", slug).single(), loadBadges()]);
    var a = res[0].data;
    if (res[0].error || !a) { root.innerHTML = backLink + "<p>" + esc(T.nf) + "</p>"; return; }
    current = a;
    document.title = a.title + (SITE === "home" ? " | Davidgistmedia" : SUFFIX);
    addSeo(a);

    var author = a.author || "Davidgistmedia", authorHref = "author.html?name=" + encodeURIComponent(author);
    var mins = Math.max(1, Math.ceil(words(a.content) / 200));
    var lab = String(a.label || "").trim().toLowerCase(), prefix = lab === "analysis" ? T.analysis : lab === "opinion" ? T.opinion : lab === "explainer" ? T.explainer : T.by;
    var paras = String(a.content || "").split(/\n+/).filter(function (p) { return p.trim(); }).map(function (p) { return "<p>" + esc(p) + "</p>"; });
    var extra = String(a.images && typeof a.images !== "string" ? JSON.stringify(a.images) : a.images || "[]");
    var extraList = []; try { extraList = JSON.parse(extra); } catch (e) {} extraList = (Array.isArray(extraList) ? extraList : []).filter(isHttps).map(function (u) { return '<figure><img src="' + esc(u) + '" alt="" loading="lazy" decoding="async"></figure>'; });
    var gap = Math.max(2, Math.floor(paras.length / (extraList.length + 1))), body = [], n = 0;
    paras.forEach(function (p, i) { body.push(p); if (n < extraList.length && (i + 1) % gap === 0) body.push(extraList[n++]); });
    while (n < extraList.length) body.push(extraList[n++]);

    var vids = String(a.video_url || "").split(/[\s,]+/).filter(isHttps).map(function (u) { return videoHtml(u, a.image_url); }).join(""), hero = "", cap = "";
    if (vids) hero = '<div class="ax-vids">' + vids + "</div>";
    else if (a.image_url) {
      var c0 = String(a.image_caption || "").trim();
      hero = '<figure class="ax-hero"><img src="' + esc(a.image_url) + '" alt="' + esc(c0) + '" fetchpriority="high"></figure>';
      if (c0) { var m = c0.match(/^(.*?)(\s*\(([^()]+)\))\s*$/); cap = '<p class="ax-cap">' + (m && m[1] ? esc(m[1]) + " <em>(" + esc(m[3]) + ")</em>" : esc(c0)) + "</p>"; }
    }
    var pub = parts(a.published_at), upd = a.updated_at ? parts(a.updated_at) : null, det = "";
    if (pub) det += esc(T.published) + " " + esc(pub.day) + ", " + esc(pub.clock);
    if (pub && upd && upd.t - pub.t > 3600000) det += "<br>" + esc(T.updated) + " " + esc(upd.day) + ", " + esc(upd.clock);
    var liked = getLikedIds().indexOf(a.id) > -1;

    root.className = "ax";
    root.innerHTML = backLink +
      '<div class="ax-wrap noad" id="ax-wrap"><article class="ax-main">' +
        '<header class="ax-head"><div class="ax-kick">' + esc(kickerOf(a)) + " &middot; " + mins + " " + esc(T.min) + "</div>" +
          '<div class="ax-titlewrap"><h1 class="ax-title">' + esc(a.title) + "</h1></div>" +
          '<button type="button" class="ax-when" id="ax-when" aria-expanded="false">' + esc(timeAgo(a.published_at)) + " " + CHEV + '</button><div class="ax-whendet" id="ax-whendet" hidden>' + det + "</div>" +
          '<div class="ax-by"><span>' + esc(prefix) + '</span><a class="ax-av" id="by-avatar" href="' + authorHref + '" aria-label="' + esc(author) + '"><span class="ini" aria-hidden="true">' + esc(initialsOf(author)) + "</span></a>" +
          '<span class="nm"><a class="ax-nm" href="' + authorHref + '">' + esc(author) + "</a>" + badgeFor(author) + "</span></div></header>" +
        hero + cap + shareHtml(a) +
        '<div class="ax-text article-body">' + body.join("") + "</div>" +
        '<div class="ax-engage engage-row"><button class="engage-btn' + (liked ? " liked" : "") + '" id="like-btn" aria-pressed="' + liked + '"><svg viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg><span id="like-count">' + (a.likes || 0) + "</span> " + esc(T.like) + '</button>' +
          '<button class="engage-btn" id="share-btn"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"/></svg>' + esc(T.share) + "</button></div>" +
        '<div class="ax-comments comments-section"><h3 id="comments-heading">' + esc(T.comments) + '</h3><div id="comment-box"></div><div id="comments-list"></div></div>' +
      '</article><aside class="ax-rail"><div id="ax-rail-ad"></div><div class="ax-rail-pop" id="ax-rail-pop"></div></aside></div>' +
      '<section class="ax-more"><div class="ax-up" id="ax-up"></div><div class="ax-pop" id="ax-pop"></div></section>';

    $("like-btn").addEventListener("click", handleLike);
    $("share-btn").addEventListener("click", handleShare);
    var cp = $("ax-copy"); if (cp) cp.addEventListener("click", function () { var url = shareUrl(a); if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { alert(T.copied); }); else prompt("", url); });
    var wb = $("ax-when"); wb.addEventListener("click", function () { var d = $("ax-whendet"); d.hidden = !d.hidden; wb.classList.toggle("open", !d.hidden); wb.setAttribute("aria-expanded", String(!d.hidden)); });
    var prog = document.createElement("div"); prog.id = "ax-prog"; document.body.appendChild(prog);
    window.addEventListener("scroll", function () { var el = $("article-root"), h = el.offsetHeight - window.innerHeight, y = window.scrollY - el.offsetTop; prog.style.width = Math.max(0, Math.min(100, h > 0 ? (y / h) * 100 : 0)) + "%"; }, { passive: true });
    showAvatar(author); renderCommentBox(); loadComments(); loadMore(); placeAds();
  }
  load();
})();
