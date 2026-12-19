/* David Gist Media - Theme engine v3. Loaded in <head> on every public page.
   Three sites (Homepage, Sport, Yoruba) each have their OWN design, and each design can have
   separate Desktop and Phone settings. If nothing was ever saved, the site looks exactly as before. */
(function () {
  "use strict";
  var KEY = "dgt_theme_v3", SK = "site_theme_v3", OLD = "site_theme_v2", PKEY = "dgt_preview_v3";

  var FONTS = {
    "Roboto": ["Roboto,system-ui,Arial,sans-serif", "Roboto:wght@400;500;700;900"],
    "Inter": ["Inter,system-ui,Arial,sans-serif", "Inter:wght@400;500;700;900"],
    "Open Sans": ["'Open Sans',system-ui,Arial,sans-serif", "Open+Sans:wght@400;600;700;800"],
    "Lato": ["Lato,system-ui,Arial,sans-serif", "Lato:wght@400;700;900"],
    "Poppins": ["Poppins,system-ui,Arial,sans-serif", "Poppins:wght@400;500;700;800"],
    "Montserrat": ["Montserrat,system-ui,Arial,sans-serif", "Montserrat:wght@400;500;700;800"],
    "Oswald": ["Oswald,Impact,Arial,sans-serif", "Oswald:wght@400;500;700"],
    "Merriweather": ["Merriweather,Georgia,serif", "Merriweather:wght@400;700;900"],
    "Playfair Display": ["'Playfair Display',Georgia,serif", "Playfair+Display:wght@400;700;800;900"],
    "Source Serif 4": ["'Source Serif 4',Georgia,serif", "Source+Serif+4:wght@400;600;700;800"],
    "Bebas Neue": ["'Bebas Neue',Impact,sans-serif", "Bebas+Neue"],
    "Anton": ["Anton,Impact,sans-serif", "Anton"],
    "Archivo Black": ["'Archivo Black',Impact,sans-serif", "Archivo+Black"],
    "Barlow Condensed": ["'Barlow Condensed','Arial Narrow',sans-serif", "Barlow+Condensed:wght@500;700;800"],
    "Rubik": ["Rubik,system-ui,Arial,sans-serif", "Rubik:wght@400;500;700;800"],
    "Roboto Slab": ["'Roboto Slab',Georgia,serif", "Roboto+Slab:wght@400;700;900"],
    "Abril Fatface": ["'Abril Fatface',Georgia,serif", "Abril+Fatface"],
    "DM Serif Display": ["'DM Serif Display',Georgia,serif", "DM+Serif+Display"],
    "Libre Baskerville": ["'Libre Baskerville',Georgia,serif", "Libre+Baskerville:wght@400;700"],
    "Lora": ["Lora,Georgia,serif", "Lora:wght@400;600;700"],
    "Georgia": ["Georgia,'Times New Roman',serif", ""],
    "System": ["system-ui,-apple-system,'Segoe UI',Arial,sans-serif", ""]
  };
  var SINGLE = { "Bebas Neue": 1, "Anton": 1, "Archivo Black": 1, "Abril Fatface": 1, "DM Serif Display": 1 };
  var PALETTES = [["Crimson", "#c8102e"], ["Vermilion", "#e8431a"], ["Orange", "#f28500"], ["Gold", "#d9a400"], ["Green", "#2e9d3b"], ["Emerald", "#008751"], ["Teal", "#0a8f8f"], ["Sky", "#0b8bd9"], ["Blue", "#1d4ed8"], ["Indigo", "#4338ca"], ["Purple", "#7e22ce"], ["Pink", "#db2777"]];

  /* parts that can be hidden: key -> [label, css selector] */
  var HIDE = {
    weather: ["Weather box", "#dgm-weather"],
    features: ["Features box", "#dgm-features"],
    newsletter: ["Newsletter box", "#dgm-news,#dgm-newsletter"],
    videos: ["Video sections", "#video-home"],
    podcasts: ["Podcast block", "#podcast-home"],
    audio: ["Live audio block", "#live-audio-home,#dgm-audio"],
    install: ["\"Get the app\" card", "#dgm-install"],
    dev: ["Developing box", ".dev"],
    swipe: ["Swipe-left story rows", ".swp"],
    mostliked: ["Most liked list", ".side"],
    ads: ["Advertisement boxes", ".adb"],
    livebar: ["Live banner", "#live-banner"],
    games: ["Games link in menu", "a[href$=\"#games\"]"],
    topbar: ["Grey date / sign-in bar", ".sp-util"]
  };

  var BASE = {
    preset: "classic",
    accent: "#c8102e", bg: "#ffffff", ink: "#111111", muted: "#5f5f5f", line: "#dcdcd8", card: "#f1f1f1",
    dbg: "#0f0f10", dink: "#f2f2ef", dmuted: "#a9a9a4", dline: "#2a2a2c", dcard: "#1a1a1c",
    header: "auto", hbg: "#111111", hink: "#ffffff", fbg: "#111111", fink: "#e6e6e6",
    hfont: "Roboto", bfont: "Roboto", hweight: "700", hcase: "none", hspace: "0", hitalic: "no", hdeco: "none", scale: 100,
    radius: 6, width: 1400, nav: "underline", mode: "user",
    brand1: "", brand2: "", logo: "", logoH: 36, footerNote: "", links: "",
    hide: {}, cats: {},
    ticker: { on: false, label: "BREAKING", items: "", bg: "" },
    announce: { on: false, text: "", link: "", bg: "" },
    slider: { on: false, pos: "middle", style: "hero", title: "Featured stories", source: "featured", cat: "", count: 5, speed: 5, height: "medium", excerpt: true, arrows: true },
    art: { layout: "cnn", bodyfont: "serif", bodysize: 19, lineh: 1.65, bar: "bar", titlesize: "l", hero: "natural", share: "rail", upnext: true, popular: true, avatar: true, progress: false, adslot: "", adafter: 2, bg: "", ink: "", accent: "", hfont: "", hweight: "", hcase: "", hspace: "", hitalic: "", tw: "m", rad: "site", dropcap: false, kick: "plain" },
    css: "",
    desktop: {}, mobile: {}
  };
  var SITEBASE = { home: {}, sport: { accent: "#ffd230" }, yoruba: { accent: "#008751" } };

  /* settings that may differ between Desktop and Phone (everything visual) */
  var STYLEKEYS = ["accent", "bg", "ink", "muted", "line", "card", "dbg", "dink", "dmuted", "dline", "dcard", "header", "hbg", "hink", "fbg", "fink", "hfont", "bfont", "hweight", "hcase", "hspace", "hitalic", "hdeco", "scale", "radius", "width", "nav"];
  var OVR_KEYS = STYLEKEYS.concat(["ticker.on", "announce.on", "slider.on", "slider.height"]);
  function isOvr(k) { return OVR_KEYS.indexOf(k) > -1 || /^(hide|cats)\./.test(k) || /^art\.(?!adslot$|adafter$)/.test(k); }

  var PRESETS = {
    classic: { name: "Classic Red", desc: "Your current look", v: {} },
    cnn: { name: "Global News", desc: "Clean white front page, bold headlines (CNN-style)", v: { header: "light", hweight: "800", radius: 3, nav: "underline", muted: "#666666" } },
    bbc: { name: "World Service", desc: "Black header, boxed menu, square pictures (BBC-style)", v: { accent: "#bb1919", header: "custom", hbg: "#000000", hink: "#ffffff", nav: "boxed", radius: 0, hfont: "Open Sans", bfont: "Open Sans", hweight: "700", card: "#f6f6f6", width: 1300 } },
    broadsheet: { name: "The Broadsheet", desc: "Navy header and serif headlines (Guardian-style)", v: { accent: "#c70000", header: "custom", hbg: "#052962", hink: "#ffffff", nav: "topbar", radius: 0, hfont: "Source Serif 4", bfont: "Source Serif 4", hweight: "700", width: 1300, card: "#f6f6f6" } },
    magazine: { name: "Magazine Classic", desc: "Cream paper, elegant serif", v: { accent: "#8a1c1c", bg: "#faf6ee", ink: "#1d1d1b", card: "#f1ebdd", line: "#ded6c3", header: "light", nav: "underline", radius: 2, hfont: "Playfair Display", bfont: "Source Serif 4", hweight: "800", width: 1250 } },
    night: { name: "Night Desk", desc: "Dark by default, bright red accent", v: { accent: "#ff3b52", mode: "dark", dbg: "#0b0f14", dcard: "#131a22", dline: "#243040", dink: "#eef2f6", header: "dark", hbg: "#0b0f14", nav: "underline", radius: 8, hfont: "Inter", bfont: "Inter", hweight: "800" } },
    gold: { name: "Gold Wire", desc: "Charcoal header with gold accent (Al Jazeera-style)", v: { accent: "#e08600", header: "custom", hbg: "#1a1a1a", hink: "#ffffff", nav: "pill", radius: 4, hfont: "Poppins", bfont: "Poppins", hweight: "700", fbg: "#1a1a1a" } },
    naija: { name: "Naija Green", desc: "Green header, rounded cards", v: { accent: "#008751", header: "custom", hbg: "#00492f", hink: "#ffffff", fbg: "#00331f", nav: "pill", radius: 10, hfont: "Montserrat", bfont: "Open Sans", hweight: "800", card: "#eef5f1" } },
    times: { name: "Daily Times", desc: "Black and white serif newspaper (New York Times-style)", v: { accent: "#326891", header: "light", nav: "underline", radius: 0, hfont: "Libre Baskerville", bfont: "Lora", hweight: "700", width: 1250, card: "#f7f7f7" } },
    wire: { name: "Wire Service", desc: "Clean white with orange accent (Reuters-style)", v: { accent: "#ff8000", header: "light", nav: "underline", radius: 2, hfont: "Rubik", bfont: "Rubik", hweight: "700", width: 1300, card: "#f5f5f5" } },
    terminal: { name: "Market Terminal", desc: "Black, wide and data-heavy (Bloomberg-style)", v: { accent: "#6d5dfc", mode: "dark", dbg: "#000000", dcard: "#0e0e12", dline: "#26262b", dink: "#f2f2f2", header: "custom", hbg: "#000000", hink: "#ffffff", fbg: "#000000", nav: "boxed", radius: 0, hfont: "Archivo Black", bfont: "Inter", hweight: "400", width: 1500 } },
    sky: { name: "Sky Bulletin", desc: "Deep blue header with red tags (Sky News-style)", v: { accent: "#e4002b", header: "custom", hbg: "#0a1f44", hink: "#ffffff", fbg: "#0a1f44", nav: "boxed", radius: 4, hfont: "Montserrat", bfont: "Open Sans", hweight: "800", card: "#eef2f8" } },
    afropulse: { name: "Afro Pulse", desc: "Loud yellow and black, big capitals", v: { accent: "#f5a300", bg: "#fffdf5", card: "#fff1c7", header: "custom", hbg: "#111111", hink: "#ffffff", fbg: "#111111", nav: "pill", radius: 12, hfont: "Anton", bfont: "Poppins", hweight: "400", hcase: "uppercase", hspace: "0.02" } },
    tabloid: { name: "Front Page Tabloid", desc: "Red banner, heavy condensed capitals", v: { accent: "#e10600", header: "accent", nav: "boxed", radius: 0, hfont: "Oswald", bfont: "Roboto", hweight: "700", hcase: "uppercase", width: 1350, hdeco: "bar" } },
    paper: { name: "Minimal Paper", desc: "Quiet black and white, elegant headlines", v: { accent: "#111111", bg: "#fcfcfa", line: "#e6e6e0", card: "#f4f4f0", header: "light", nav: "underline", radius: 0, hfont: "DM Serif Display", bfont: "Inter", hweight: "400", width: 1200 } },
    sunrise: { name: "Sunrise Lifestyle", desc: "Warm, rounded lifestyle magazine", v: { accent: "#f2543d", bg: "#fff9f5", card: "#ffeee6", line: "#f0ddd2", header: "light", nav: "pill", radius: 16, hfont: "Abril Fatface", bfont: "Lato", hweight: "400", width: 1300 } },
    tech: { name: "Modern Tech", desc: "Purple accent, big radius (The Verge-style)", v: { accent: "#5200ff", header: "light", nav: "pill", radius: 14, hfont: "Poppins", bfont: "Inter", hweight: "700", width: 1300, card: "#f4f2fb" } }
  };

  /* ready-made designs for story pages (Admin > Article design). Unlisted settings go back to their defaults. */
  var ART_PRESETS = {
    cnn: { name: "News Desk", desc: "Share icons left, big headline with accent bar, ad column right (CNN-style)", v: {} },
    bbc: { name: "Clean Report", desc: "Bold sans headline, wide picture, coloured section tag (BBC-style)", v: { layout: "simple", bodyfont: "theme", bodysize: 18, bar: "none", hero: "wide", share: "inline", hfont: "Open Sans", hweight: "800", accent: "#bb1919", kick: "tag", rad: "0", popular: false } },
    times: { name: "Newspaper", desc: "Centered serif headline and text (New York Times-style)", v: { layout: "centered", bodysize: 20, lineh: 1.7, bar: "none", titlesize: "xl", hfont: "Libre Baskerville", hweight: "700", share: "inline", accent: "#326891", rad: "0", popular: false } },
    guardian: { name: "Long Read", desc: "Serif headline with underline, Most popular beside the story (Guardian-style)", v: { layout: "sidebar", bodysize: 20, lineh: 1.7, bar: "under", hfont: "Source Serif 4", hweight: "700", accent: "#c70000", hero: "wide", share: "inline", rad: "0", tw: "l" } },
    magazine: { name: "Magazine Feature", desc: "Cream paper, drop cap and elegant headline", v: { layout: "centered", bodysize: 21, lineh: 1.8, bar: "bar", titlesize: "xl", hfont: "Playfair Display", hweight: "800", bg: "#faf6ee", ink: "#1d1d1b", accent: "#8a1c1c", dropcap: true, hero: "wide", share: "inline", rad: "0", popular: false } },
    tabloid: { name: "Tabloid Bold", desc: "Heavy capital headlines and a red tag", v: { layout: "cnn", bodyfont: "theme", bodysize: 18, titlesize: "xl", hfont: "Oswald", hweight: "700", hcase: "uppercase", accent: "#e10600", hero: "wide", kick: "tag", rad: "0" } },
    night: { name: "Night Reader", desc: "Always dark, easy on the eyes, with a reading progress bar", v: { layout: "centered", bodysize: 20, lineh: 1.75, bar: "under", bg: "#0b0f14", ink: "#eef2f6", accent: "#ff3b52", hfont: "Inter", hweight: "800", share: "inline", rad: "14", progress: true } },
    minimal: { name: "Minimal Blog", desc: "Quiet single column, no share icons", v: { layout: "simple", bar: "none", titlesize: "m", hfont: "DM Serif Display", hweight: "400", share: "hidden", popular: false, avatar: false, rad: "0", tw: "s" } },
    wire: { name: "Wire Report", desc: "Compact news-wire look with orange tag (Reuters-style)", v: { layout: "sidebar", bodyfont: "theme", bodysize: 17, lineh: 1.6, bar: "none", titlesize: "m", hfont: "Rubik", hweight: "700", accent: "#ff8000", kick: "tag", rad: "6", share: "inline" } },
    afro: { name: "Afro Pulse Feature", desc: "Yellow accent, big capitals, rounded pictures", v: { layout: "centered", bodyfont: "theme", bodysize: 18, titlesize: "xl", hfont: "Anton", hweight: "400", hcase: "uppercase", hspace: "0.02", accent: "#f5a300", bg: "#fffdf5", ink: "#161616", kick: "tag", rad: "14", hero: "wide", share: "inline" } },
    tech: { name: "Tech Blog", desc: "Purple accent, very round pictures", v: { layout: "centered", bodyfont: "theme", bodysize: 18, bar: "under", hfont: "Poppins", hweight: "700", accent: "#5200ff", rad: "24", hero: "wide", share: "inline", popular: false } }
  };

  var cur = null, preview = /[?&]dgt_preview=1/.test(location.search);

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function siteOf() {
    var p = String(location.pathname || "").toLowerCase();
    return /\/yoruba[^\/]*$/.test(p) ? "yoruba" : /\/sport[^\/]*$/.test(p) ? "sport" : "home";
  }
  function siteBase(site) { return clone(SITEBASE[site] || {}); }
  function build(raw) {
    var c = clone(BASE);
    raw = raw || {};
    Object.keys(raw).forEach(function (k) {
      var v = raw[k];
      if (v && typeof v === "object" && !Array.isArray(v) && c[k] && typeof c[k] === "object") Object.assign(c[k], v);
      else if (k in c) c[k] = v;
    });
    return c;
  }
  /* switch template for the WHOLE site (all devices); your logo, ticker, slider, links, hidden parts stay */
  function withPreset(c, id, site) {
    var p = PRESETS[id]; if (!p) return c;
    var out = build(siteBase(site));
    ["brand1", "brand2", "logo", "logoH", "footerNote", "links", "hide", "cats", "ticker", "announce", "slider", "art", "css"].forEach(function (k) { out[k] = clone(c[k]); });
    Object.keys(p.v).forEach(function (k) { out[k] = p.v[k]; });
    out.preset = id; out.desktop = {}; out.mobile = {};
    ["desktop", "mobile"].forEach(function (d) { if (c[d] && c[d].art) out[d].art = clone(c[d].art); });
    return out;
  }
  /* the visual settings of a template, used when a template is applied to Desktop only or Phone only */
  function presetStyle(id, site) {
    var b = build(withPreset(build(siteBase(site)), id, site)), o = {};
    STYLEKEYS.forEach(function (k) { o[k] = b[k]; });
    return o;
  }
  function mergeDev(c, o) {
    var m = clone(c); delete m.desktop; delete m.mobile;
    Object.keys(o || {}).forEach(function (k) {
      var v = o[k];
      if (v && typeof v === "object" && m[k] && typeof m[k] === "object") Object.assign(m[k], v); else m[k] = v;
    });
    return m;
  }
  function parseStore(rows) {
    var v3 = null, v2 = null;
    (rows || []).forEach(function (r) { if (r.key === SK) v3 = r.value; else if (r.key === OLD) v2 = r.value; });
    try { if (v3) { var s = JSON.parse(v3); if (s && typeof s === "object") return s; } } catch (e) {}
    try { if (v2) { var o = JSON.parse(v2); if (o && typeof o === "object") return { v: 3, home: o }; } } catch (e) {}
    return null;
  }

  function col(v, d) { return /^#[0-9a-f]{6}$/i.test(String(v || "")) ? v : d; }
  function num(v, a, b, d) { v = Number(v); return isNaN(v) ? d : Math.max(a, Math.min(b, v)); }
  function on(hex) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? "#111111" : "#ffffff";
  }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function okUrl(u) { return /^(https:\/\/|\/)\S+$/i.test(String(u || "")) || /^[\w.\-\/]+\.(png|jpe?g|svg|webp|gif)$/i.test(String(u || "")); }

  /* CSS for ONE complete design (no device wrapper) */
  function css(c) {
    var h = (FONTS[c.hfont] || FONTS.Roboto)[0], b = (FONTS[c.bfont] || FONTS.Roboto)[0];
    var accent = col(c.accent, "#c8102e");
    var hb = "#111111", hi = "#ffffff", bs = accent, hdr = true;
    if (c.header === "light") { hb = "var(--bg)"; hi = "var(--ink)"; }
    else if (c.header === "accent") { hb = accent; hi = on(accent); bs = hi; }
    else if (c.header === "custom") { hb = col(c.hbg, "#111111"); hi = col(c.hink, "#ffffff"); }
    else if (c.header !== "dark") hdr = false;
    var fb = col(c.fbg, "#111111"), fi = col(c.fink, "#e6e6e6");
    var R = num(c.radius, 0, 28, 6), W = num(c.width, 1000, 1800, 1400), S = num(c.scale, 85, 125, 100);
    var hw = SINGLE[c.hfont] ? "400" : (["400", "500", "700", "800", "900"].indexOf(String(c.hweight)) > -1 ? c.hweight : "700");
    var sp = ["-0.02", "0", "0.02", "0.04"].indexOf(String(c.hspace)) > -1 ? c.hspace : "0";
    var o = [];
    o.push(":root{--bg:" + col(c.bg, "#ffffff") + ";--ink:" + col(c.ink, "#111111") + ";--muted:" + col(c.muted, "#5f5f5f") + ";--line:" + col(c.line, "#dcdcd8") + ";--card:" + col(c.card, "#f1f1f1") +
      ";--font:" + b + ";--dgt-on:" + on(accent) + ";--dgt-r:" + R + "px;--dgt-w:" + W + "px;--dgt-hb:" + hb + ";--dgt-hi:" + hi + ";--dgt-fb:" + fb + ";--dgt-fi:" + fi +
      ";--dg-accent:" + accent + ";--red:" + accent + "}");
    o.push("html[data-theme=\"dark\"]{--bg:" + col(c.dbg, "#0f0f10") + ";--ink:" + col(c.dink, "#f2f2ef") + ";--muted:" + col(c.dmuted, "#a9a9a4") + ";--line:" + col(c.dline, "#2a2a2c") + ";--card:" + col(c.dcard, "#1a1a1c") + ";--red:color-mix(in srgb," + accent + " 72%,#ffffff)}");
    o.push("html{font-size:" + S + "%}body{font-family:var(--font)}");
    var HF = ".ax-title,.ax-unt,.ax-pl a,.ax-h,.head h2,.cat-head h2,.dgs-cap h3,.dgs-card b,.t,.bt,.rwt,.tlt,.dev-t,.swt b,.lead h2,.cn-headline h1,.art h1,.sp-page,.lvh-cap h2,.cn-text .t,.cn-img .t,.cn-thumb .t,.mr a,.rel-t,.author-title,.topstory .bt";
    o.push(HF + "{font-family:" + h + "!important}");
    var HM = ".ax-title,.bt,.lead h2,.cn-headline h1,.art h1,.sp-page,.lvh-cap h2,.author-title,.topstory .bt";
    o.push(HM + "{font-weight:" + hw + "!important;letter-spacing:" + sp + "em" + (c.hitalic === "yes" ? ";font-style:italic" : "") + (c.hcase === "uppercase" ? ";text-transform:uppercase" : "") + "}");
    if (c.hdeco === "bar") o.push(".art h1,.sp-page,.topstory .bt,.lvh-cap h2{border-left:6px solid var(--dg-accent);padding-left:12px}");
    else if (c.hdeco === "under") o.push(".art h1,.sp-page{padding-bottom:12px;border-bottom:4px solid var(--dg-accent)}");
    if (hdr) {
      o.push(".sp-top{background:var(--dgt-hb)!important;color:var(--dgt-hi)!important" + (c.header === "light" ? ";border-bottom:1px solid var(--line)" : "") + "}");
      o.push(".sp-brand{color:var(--dgt-hi)!important}.sp-brand span:not(.logo-tag){color:" + bs + "!important}");
      o.push(".sp-top .sp-btn,.sp-desk-link{color:var(--dgt-hi)!important}.sp-top .sp-btn{border-color:color-mix(in srgb,var(--dgt-hi) 30%,transparent)!important}");
    }
    o.push("main,.sp-util .in,.sp-top .in,.sp-nav .in,.sp-search form,.sx .in{max-width:var(--dgt-w)!important}");
    o.push(".ax-hero img,.ax-un .im img,.ph img,.noimg,.lead,.swc,.rw .rwi img,.item .th img,.cn-thumb .th img,.cn-img .ph img,.hero-fig img,.rel-th img,.topstory .bph img,.big .bph img,.lvh-box,.side .box,.profile{border-radius:var(--dgt-r)!important}");
    o.push(".lead .tag,.sp-search button,.engage-btn.liked,.gm .gbtn:not(.ghost),.ap-btn{background:var(--dg-accent);color:var(--dgt-on)!important}");
    var n = c.nav;
    if (n === "pill") o.push(".sp-nav a{margin:7px 3px!important;padding:8px 15px!important;border-radius:999px;border-bottom:0!important}.sp-nav a.on{background:var(--dg-accent);color:var(--dgt-on)!important}");
    else if (n === "boxed") o.push(".sp-nav{background:var(--dgt-hb)!important;border-bottom:0!important}.sp-nav a{color:var(--dgt-hi)!important;opacity:.82;border-bottom:0!important;padding:14px 16px!important}.sp-nav a:hover{opacity:1}.sp-nav a.on{opacity:1;background:var(--dg-accent);color:var(--dgt-on)!important}");
    else if (n === "topbar") o.push(".sp-nav a{border-bottom:0!important;border-top:4px solid transparent!important}.sp-nav a.on{border-top-color:var(--dg-accent)!important}");
    o.push(".sx{background:var(--dgt-fb)!important;color:var(--dgt-fi)!important}.sx-cols a,.sx-tag,.sx-copy{color:var(--dgt-fi)!important;opacity:.85}.sx-brand{color:var(--dgt-fi)!important}");
    var hid = [];
    Object.keys(HIDE).forEach(function (k) { if (c.hide && c.hide[k]) hid.push(HIDE[k][1]); });
    Object.keys(c.cats || {}).forEach(function (k) {
      if (c.cats[k] && /^[a-z0-9_-]+$/i.test(k)) hid.push(".sp-nav a[href$=\"#" + k + "\"]", ".sp-drawer a[href$=\"#" + k + "\"]");
    });
    if (!(c.slider && c.slider.on)) hid.push("#dgt-slider");
    if (!(c.ticker && c.ticker.on)) hid.push("#dgt-ticker");
    if (!(c.announce && c.announce.on)) hid.push("#dgt-ann");
    if (hid.length) o.push(hid.join(",") + "{display:none!important}");
    var sh = ["short", "medium", "tall"].indexOf(c.slider && c.slider.height) > -1 ? c.slider.height : "medium";
    var AR = { short: ["16/9", "21/7"], medium: ["4/3", "16/7.5"], tall: ["4/5", "16/9"] }[sh];
    o.push("#dgt-slider{max-width:var(--dgt-w);margin:0 auto;padding:0 20px 10px}" +
      "#dgt-slider .dgs-h{display:flex;align-items:center;gap:10px;margin:30px 0 14px}#dgt-slider .dgs-h::before{content:'';width:5px;height:1.15em;background:var(--dg-accent)}#dgt-slider .dgs-h h2{margin:0;font-size:.9rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em}" +
      ".dgs-stage{position:relative;overflow:hidden;border-radius:var(--dgt-r);background:#111;color:#fff;aspect-ratio:" + AR[0] + "}" +
      "@media(min-width:900px){.dgs-stage{aspect-ratio:" + AR[1] + "}}" +
      ".dgs-track{display:flex;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.dgs-track::-webkit-scrollbar{display:none}" +
      ".dgs-slide{position:relative;flex:0 0 100%;height:100%;display:block;scroll-snap-align:start;color:#fff}.dgs-slide img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}" +
      ".dgs-slide::after,.dgs-card::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.88),rgba(0,0,0,.35) 45%,rgba(0,0,0,0) 75%)}" +
      ".dgs-cap{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:22px 26px 38px}.dgs-tag{display:inline-block;padding:4px 9px;border-radius:3px;background:var(--dg-accent);color:var(--dgt-on);font-size:.72rem;font-weight:900;letter-spacing:.07em;text-transform:uppercase}" +
      ".dgs-cap h3{margin:9px 0 0;font-size:1.5rem;line-height:1.15;max-width:820px;color:#fff}.dgs-cap p{margin:8px 0 0;max-width:760px;font-size:.98rem;line-height:1.4;color:#e8e8e8}" +
      "@media(min-width:900px){.dgs-cap h3{font-size:2.1rem}}" +
      ".dgs-ar{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:42px;height:42px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:1.3rem;cursor:pointer}.dgs-ar.p{left:12px}.dgs-ar.n{right:12px}.dgs-ar:hover{background:var(--dg-accent);color:var(--dgt-on)}" +
      ".dgs-dots{position:absolute;left:0;right:0;bottom:12px;z-index:3;display:flex;justify-content:center;gap:7px}.dgs-dots i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.5)}.dgs-dots i.on{background:#fff;width:22px;border-radius:4px}" +
      ".dgs-cards{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.dgs-cards::-webkit-scrollbar{display:none}" +
      ".dgs-card{position:relative;flex:0 0 min(78%,300px);aspect-ratio:4/5;border-radius:var(--dgt-r);overflow:hidden;background:#222;color:#fff;scroll-snap-align:start;display:block}.dgs-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}" +
      ".dgs-card .dgs-cap{padding:16px}.dgs-card b{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;margin-top:9px;font-size:1.05rem;line-height:1.22;color:#fff}" +
      "@media(min-width:900px){.dgs-card{flex-basis:calc(25% - 11px)}}@media(max-width:520px){#dgt-slider{padding:0 14px 10px}}");
    var tb = col(c.ticker && c.ticker.bg, accent), ab = col(c.announce && c.announce.bg, "#111111");
    o.push("#dgt-ticker{display:flex;align-items:stretch;background:" + tb + ";color:" + on(tb) + ";overflow:hidden;font-size:.88rem;font-weight:700}" +
      "#dgt-ticker .lbl{flex:0 0 auto;padding:9px 14px;background:rgba(0,0,0,.25);letter-spacing:.08em;text-transform:uppercase;font-size:.75rem;display:flex;align-items:center}" +
      "#dgt-ticker .trk{flex:1;overflow:hidden;display:flex;align-items:center}" +
      "#dgt-ticker .mv{display:inline-block;white-space:nowrap;padding-left:100%;animation:dgtm var(--d,30s) linear infinite}" +
      "#dgt-ticker:hover .mv{animation-play-state:paused}#dgt-ticker .it{margin-right:56px;color:inherit}#dgt-ticker a.it:hover{text-decoration:underline}" +
      "@keyframes dgtm{to{transform:translateX(-100%)}}" +
      "#dgt-ann{position:relative;background:" + ab + ";color:" + on(ab) + ";text-align:center;padding:9px 42px 9px 14px;font-size:.88rem;font-weight:600}#dgt-ann a{text-decoration:underline;color:inherit}" +
      "#dgt-ann button{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;color:inherit;font-size:1.2rem;cursor:pointer}" +
      ".dgt-fn{padding:14px 0 0;font-size:.85rem}" +
      "#dgt-pv{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:9999;background:#111;color:#fff;border-radius:999px;padding:6px 14px;font:700 .75rem system-ui}");
    if (c.css) o.push(String(c.css).replace(/<\/style/gi, ""));
    return o.join("\n");
  }
  /* one design, or two (Desktop 900px and wider / Phone below 900px) when they differ */
  function fullCss(c) {
    var d = c.desktop || {}, m = c.mobile || {};
    if (!Object.keys(d).length && !Object.keys(m).length) return css(c);
    return "@media(min-width:900px){" + css(mergeDev(c, d)) + "}\n@media(max-width:899px){" + css(mergeDev(c, m)) + "}";
  }
  function anyOn(c, k) { return [c, c.desktop, c.mobile].some(function (x) { return x && x[k] && x[k].on; }); }

  function whenReady(fn) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn(); }
  function links(c) {
    return String(c.links || "").split("\n").map(function (l) {
      var p = l.split("|"), t = (p[0] || "").trim(), u = (p[1] || "").trim();
      return t && /^(https?:\/\/|\/|[\w.\-]+\.html|#)/i.test(u) ? [t, u] : null;
    }).filter(Boolean);
  }
  function addLinks(el, list) {
    if (!el || el.querySelector(".dgt-x")) return;
    list.forEach(function (l) {
      var a = document.createElement("a");
      a.className = "dgt-x" + (el.closest(".sp-drawer") ? " dr-l" : ""); a.href = l[1]; a.textContent = l[0];
      el.appendChild(a);
    });
  }

  /* ---------- slider (Homepage in the middle or top; Sport and Yoruba at the top) ---------- */
  var sliderTimer = null, sliderObs = null, sliderKey = "", slideCache = {};
  function optImg(u, w) { try { if (u.indexOf("supabase.co") > -1) return u + (u.indexOf("?") > -1 ? "&" : "?") + "width=" + w + "&quality=75"; } catch (e) {} return u; }
  function waitSb(fn, n) {
    var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
    if (sb) return fn(sb);
    if ((n || 0) < 50) setTimeout(function () { waitSb(fn, (n || 0) + 1); }, 200);
  }
  function removeSlider() {
    var old = document.getElementById("dgt-slider"); if (old) old.remove();
    clearInterval(sliderTimer); sliderTimer = null;
    if (sliderObs) { sliderObs.disconnect(); sliderObs = null; }
  }
  function buildSlider() {
    var c = cur, site = siteOf(), hs = document.getElementById("hero-section") || document.getElementById("content");
    if (!hs || !c || !anyOn(c, "slider")) { sliderKey = "off"; removeSlider(); return; }
    var s = c.slider, key = site + JSON.stringify(s);
    if (key === sliderKey && document.getElementById("dgt-slider")) return;
    sliderKey = key; removeSlider();
    var count = num(s.count, 2, 10, 5), qk = site + "|" + s.source + "|" + s.cat + "|" + count;
    var box = document.createElement("section"); box.id = "dgt-slider"; box.hidden = true;
    var anchor = (site === "home" && s.pos !== "top") ? (document.getElementById("live-banner") || hs.nextSibling) : hs;
    hs.parentNode.insertBefore(box, anchor);
    function vis() { box.hidden = !box.getAttribute("data-ready") || !hs.querySelector(".hero,.cn-hero"); }
    sliderObs = new MutationObserver(vis); sliderObs.observe(hs, { childList: true });
    var page = site === "sport" ? "sport-article.html" : site === "yoruba" ? "yoruba-article.html" : "article.html";
    function draw(list) {
      if (!list.length) return;
      var hero = s.style !== "cards", slides = list.map(function (a, i) {
        var lab = site === "sport" ? "Sport" : site === "yoruba" ? "Yorùbá" : String(a.category || "News").replace(/^./, function (m) { return m.toUpperCase(); });
        return '<a class="' + (hero ? "dgs-slide" : "dgs-card") + '" href="' + page + "?slug=" + encodeURIComponent(a.slug) + '"><img src="' + esc(optImg(a.image_url, hero ? 1400 : 600)) + '" alt=""' + (i ? ' loading="lazy"' : "") + '><span class="dgs-cap"><span class="dgs-tag">' + esc(lab) + "</span>" + (hero ? "<h3>" + esc(a.title) + "</h3>" : "<b>" + esc(a.title) + "</b>") + (hero && s.excerpt && a.excerpt ? "<p>" + esc(a.excerpt) + "</p>" : "") + "</span></a>";
      }).join("");
      var ttl = String(s.title || "").trim();
      box.innerHTML = (ttl ? '<div class="dgs-h"><h2>' + esc(ttl) + "</h2></div>" : "") +
        (hero ? '<div class="dgs-stage"><div class="dgs-track">' + slides + "</div>" +
          (s.arrows !== false && list.length > 1 ? '<button type="button" class="dgs-ar p" aria-label="Previous">&#8249;</button><button type="button" class="dgs-ar n" aria-label="Next">&#8250;</button>' : "") +
          (list.length > 1 ? '<div class="dgs-dots">' + list.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") + "</div>"
          : '<div class="dgs-cards">' + slides + "</div>");
      box.setAttribute("data-ready", "1"); vis();
      var tr = box.querySelector(".dgs-track,.dgs-cards"), kids = tr.children, paused = false;
      function step() { return hero ? tr.clientWidth : (kids[0].offsetWidth + 14); }
      function move(d) {
        var st = step(), end = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4;
        if (d > 0 && end) tr.scrollTo({ left: 0, behavior: "smooth" });
        else if (d < 0 && tr.scrollLeft < 4) tr.scrollTo({ left: tr.scrollWidth, behavior: "smooth" });
        else tr.scrollBy({ left: d * st, behavior: "smooth" });
      }
      var p = box.querySelector(".dgs-ar.p"), n = box.querySelector(".dgs-ar.n");
      if (p) p.onclick = function () { move(-1); };
      if (n) n.onclick = function () { move(1); };
      var dots = box.querySelectorAll(".dgs-dots i");
      if (dots.length) tr.addEventListener("scroll", function () { var i = Math.round(tr.scrollLeft / (step() || 1)); [].forEach.call(dots, function (d, k) { d.className = k === i ? "on" : ""; }); }, { passive: true });
      ["mouseenter", "touchstart", "pointerdown"].forEach(function (ev) { box.addEventListener(ev, function () { paused = true; }, { passive: true }); });
      box.addEventListener("mouseleave", function () { paused = false; });
      sliderTimer = setInterval(function () { if (!paused && !document.hidden && list.length > 1) move(1); }, num(s.speed, 2, 20, 5) * 1000);
    }
    if (slideCache[qk]) { draw(slideCache[qk]); return; }
    waitSb(function (sb) {
      var q = sb.from("articles").select("id,slug,title,excerpt,image_url,category,featured,published_at").not("image_url", "is", null).order("published_at", { ascending: false }).limit(60);
      if (site === "sport") q = q.eq("category", "sports");
      else if (site === "yoruba") q = q.eq("category", "yoruba");
      else if (s.source === "category" && /^[a-z]+$/.test(s.cat || "")) q = q.eq("category", s.cat);
      else q = q.not("category", "in", "(sports,yoruba)");
      q.then(function (r) {
        var rows = (r && r.data || []).filter(function (a) { return a.slug && a.title && /^https:\/\//i.test(a.image_url || ""); });
        if (s.source === "featured") rows = rows.filter(function (a) { return a.featured; }).concat(rows.filter(function (a) { return !a.featured; }));
        rows = rows.slice(0, count); slideCache[qk] = rows;
        if (sliderKey === key) draw(rows);
      }, function () {});
    });
  }

  var obs = [];
  function decorateCore() {
    var c = cur;
    [].forEach.call(document.querySelectorAll(".dgt-x,#dgt-ticker,#dgt-ann,.dgt-fn,#dgt-pv"), function (e) { e.remove(); });
    obs.forEach(function (o) { o.disconnect(); }); obs = [];
    [].forEach.call(document.querySelectorAll(".sp-brand,.dr-logo,.sx-brand"), function (a) {
      if (a.querySelector(".logo-tag")) return;
      if (a.getAttribute("data-orig") == null) a.setAttribute("data-orig", a.innerHTML);
      if (c && c.logo && okUrl(c.logo)) a.innerHTML = '<img src="' + esc(c.logo) + '" alt="' + esc((c.brand1 + " " + c.brand2).trim() || "Logo") + '" style="height:' + num(c.logoH, 16, 90, 36) + 'px;width:auto;display:block">';
      else if (c && (c.brand1 || c.brand2)) a.innerHTML = esc(c.brand1) + "<span>" + (c.brand2 ? " " + esc(c.brand2) : "") + "</span>";
      else a.innerHTML = a.getAttribute("data-orig");
    });
    if (preview) { var pv = document.createElement("div"); pv.id = "dgt-pv"; pv.textContent = "Preview - not published yet"; document.body.appendChild(pv); }
    buildSlider();
    if (!c) return;
    var L = links(c);
    if (L.length) {
      [].forEach.call(document.querySelectorAll(".sp-nav .in,.sp-drawer .in"), function (el) {
        addLinks(el, L);
        var o = new MutationObserver(function () { addLinks(el, L); });
        o.observe(el, { childList: true }); obs.push(o);
      });
    }
    var main = document.querySelector("main"), nav = document.querySelector(".sp-nav");
    if (anyOn(c, "ticker") && String(c.ticker.items).trim()) {
      var items = String(c.ticker.items).split("\n").map(function (x) { return x.trim(); }).filter(Boolean), len = 0;
      var html = items.map(function (x) {
        var p = x.split("|"), t = p[0].trim(), u = (p[1] || "").trim(); len += t.length;
        return /^(https?:\/\/|\/|[\w.\-]+\.html)/i.test(u) ? '<a class="it" href="' + esc(u) + '">' + esc(t) + "</a>" : '<span class="it">' + esc(t) + "</span>";
      }).join("");
      var tk = document.createElement("div"); tk.id = "dgt-ticker";
      tk.innerHTML = '<span class="lbl">' + esc(c.ticker.label || "Breaking") + '</span><div class="trk"><div class="mv" style="--d:' + Math.max(18, Math.round(len * 0.28)) + 's">' + html + "</div></div>";
      if (nav && nav.parentNode) nav.parentNode.insertBefore(tk, nav.nextSibling); else if (main) main.parentNode.insertBefore(tk, main);
    }
    if (anyOn(c, "announce") && String(c.announce.text).trim() && !sessionStorage.getItem("dgt_ann_x")) {
      var an = document.createElement("div"); an.id = "dgt-ann";
      var lk = (okUrl(c.announce.link) || /^https?:\/\//i.test(c.announce.link || "")) ? ' <a href="' + esc(c.announce.link) + '">Read more</a>' : "";
      an.innerHTML = esc(c.announce.text) + lk + '<button type="button" aria-label="Close">&times;</button>';
      an.querySelector("button").onclick = function () { an.remove(); try { sessionStorage.setItem("dgt_ann_x", "1"); } catch (e) {} };
      document.body.insertBefore(an, document.body.firstChild);
    }
    if (c.footerNote) {
      var tries = 0;
      (function put() {
        var f = document.querySelector(".sx .in,#site-footer footer .in,#site-footer");
        if (!f) { if (++tries < 20) setTimeout(put, 400); return; }
        if (f.querySelector(".dgt-fn")) return;
        var p = document.createElement("p"); p.className = "dgt-fn sx-copy"; p.textContent = c.footerNote; f.appendChild(p);
      })();
    }
  }

  /* store = { home: {...}, sport: {...}, yoruba: {...} }; this page uses the slice for its own site */
  /* story-page look (from js/article-view.js), with separate Desktop / Phone settings */
  function artStyle() {
    var el = document.getElementById("dgt-art");
    if (!cur || !window.DGA || !window.DGA.css) { if (el) el.remove(); return; }
    var d = cur.desktop || {}, m = cur.mobile || {}, out;
    if (!Object.keys(d).length && !Object.keys(m).length) out = window.DGA.css(cur.art);
    else out = "@media(min-width:900px){" + window.DGA.css(mergeDev(cur, d).art) + "}\n@media(max-width:899px){" + window.DGA.css(mergeDev(cur, m).art) + "}";
    if (!el) { el = document.createElement("style"); el.id = "dgt-art"; document.documentElement.appendChild(el); }
    el.textContent = out;
  }
  function decorate() {
    decorateCore(); artStyle();
    try { window.dispatchEvent(new Event("dgt:apply")); } catch (e) {}
  }

  function apply(store) {
    var raw = store && store[siteOf()] ? store[siteOf()] : null;
    var el = document.getElementById("dgt-style"), fl = document.getElementById("dgt-fonts");
    cur = raw ? build(raw) : null;
    if (!cur) { if (el) el.remove(); if (fl) fl.remove(); whenReady(decorate); return; }
    if (!el) { el = document.createElement("style"); el.id = "dgt-style"; document.documentElement.appendChild(el); }
    el.textContent = fullCss(cur);
    var fam = [];
    [cur.hfont, cur.bfont, cur.art && cur.art.hfont].concat([cur.desktop, cur.mobile].map(function (x) { return x && x.art && x.art.hfont; }), [cur.desktop, cur.mobile].map(function (x) { return x && x.hfont; }), [cur.desktop, cur.mobile].map(function (x) { return x && x.bfont; })).forEach(function (n) {
      var f = FONTS[n]; if (f && f[1] && fam.indexOf(f[1]) < 0) fam.push(f[1]);
    });
    if (fam.length) {
      if (!fl) { fl = document.createElement("link"); fl.id = "dgt-fonts"; fl.rel = "stylesheet"; document.head.appendChild(fl); }
      var href = "https://fonts.googleapis.com/css2?family=" + fam.join("&family=") + "&display=swap";
      if (fl.href !== href) fl.href = href;
    } else if (fl) fl.remove();
    try {
      if (!localStorage.getItem("dg_theme") && !localStorage.getItem("theme")) {
        if (cur.mode === "dark") document.documentElement.setAttribute("data-theme", "dark");
        else if (cur.mode === "light") document.documentElement.removeAttribute("data-theme");
      }
    } catch (e) {}
    whenReady(decorate);
  }

  window.DGT = { current: function () { return cur; }, FONTS: FONTS, HIDE: HIDE, PRESETS: PRESETS, ART_PRESETS: ART_PRESETS, PALETTES: PALETTES, BASE: BASE, STYLEKEYS: STYLEKEYS, OVR_KEYS: OVR_KEYS,
    KEY: KEY, SK: SK, OLD: OLD, PKEY: PKEY, isOvr: isOvr, siteOf: siteOf, siteBase: siteBase, build: build, withPreset: withPreset,
    presetStyle: presetStyle, parseStore: parseStore, css: css, fullCss: fullCss, apply: apply };
  if (window.DGT_NOAPPLY) return;

  var raw = null;
  try { raw = JSON.parse(localStorage.getItem(preview ? PKEY : KEY) || "null"); } catch (e) {}
  if (raw) apply(raw);
  window.addEventListener("load", function () { if (cur) decorate(); });

  if (preview) {
    window.addEventListener("message", function (e) {
      if (e.origin === location.origin && e.data && e.data.dgt) apply(e.data.dgt);
    });
    return;
  }

  var tries = 0;
  (function wait() {
    var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
    if (!sb) { if (++tries < 50) setTimeout(wait, 200); return; }
    sb.from("settings").select("key,value").in("key", [SK, OLD]).then(function (r) {
      var store = parseStore(r && r.data), now = store ? JSON.stringify(store) : "", old = "";
      try { old = localStorage.getItem(KEY) || ""; } catch (e) {}
      if (now === old) return;
      try { if (now) localStorage.setItem(KEY, now); else localStorage.removeItem(KEY); } catch (e) {}
      apply(store);
    }, function () {});
  })();
})();
