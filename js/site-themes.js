/* David Gist Media - Theme engine. Loaded on every public page (in <head>).
   Reads the saved theme (Supabase "settings" key site_theme_v2), applies colours, fonts, layout,
   breaking ticker, announcement bar, logo, extra menu links and footer note.
   If no theme was ever saved, the site looks exactly as it does today. */
(function () {
  "use strict";
  var KEY = "dgt_theme_v1", SK = "site_theme_v2", PKEY = "dgt_preview";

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
    "Georgia": ["Georgia,'Times New Roman',serif", ""],
    "System": ["system-ui,-apple-system,'Segoe UI',Arial,sans-serif", ""]
  };

  /* parts of the homepage that can be hidden: key -> [label, css selector] */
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
    header: "dark", hbg: "#111111", hink: "#ffffff", fbg: "#111111", fink: "#e6e6e6",
    hfont: "Roboto", bfont: "Roboto", hweight: "700", hcase: "none", scale: 100,
    radius: 6, width: 1400, nav: "underline", mode: "user",
    brand1: "", brand2: "", logo: "", logoH: 36, footerNote: "", links: "",
    hide: {}, cats: {},
    ticker: { on: false, label: "BREAKING", items: "", bg: "" },
    announce: { on: false, text: "", link: "", bg: "" },
    css: ""
  };

  var PRESETS = {
    classic: { name: "Classic Red", desc: "Your current look", v: {} },
    cnn: { name: "Global News", desc: "Clean white front page, bold headlines (CNN-style)", v: { header: "light", hweight: "800", radius: 3, nav: "underline", muted: "#666666" } },
    bbc: { name: "World Service", desc: "Black header, boxed menu, square pictures (BBC-style)", v: { accent: "#bb1919", header: "custom", hbg: "#000000", hink: "#ffffff", nav: "boxed", radius: 0, hfont: "Open Sans", bfont: "Open Sans", hweight: "700", card: "#f6f6f6", width: 1300 } },
    broadsheet: { name: "The Broadsheet", desc: "Navy header and serif headlines (Guardian-style)", v: { accent: "#c70000", header: "custom", hbg: "#052962", hink: "#ffffff", nav: "topbar", radius: 0, hfont: "Source Serif 4", bfont: "Source Serif 4", hweight: "700", width: 1300, card: "#f6f6f6" } },
    magazine: { name: "Magazine Classic", desc: "Cream paper, elegant serif (long-read magazine)", v: { accent: "#8a1c1c", bg: "#faf6ee", ink: "#1d1d1b", card: "#f1ebdd", line: "#ded6c3", header: "light", nav: "underline", radius: 2, hfont: "Playfair Display", bfont: "Source Serif 4", hweight: "800", width: 1250 } },
    night: { name: "Night Desk", desc: "Dark by default, bright red accent", v: { accent: "#ff3b52", mode: "dark", dbg: "#0b0f14", dcard: "#131a22", dline: "#243040", dink: "#eef2f6", header: "dark", hbg: "#0b0f14", nav: "underline", radius: 8, hfont: "Inter", bfont: "Inter", hweight: "800" } },
    gold: { name: "Gold Wire", desc: "Charcoal header with gold accent (Al Jazeera-style)", v: { accent: "#e08600", header: "custom", hbg: "#1a1a1a", hink: "#ffffff", nav: "pill", radius: 4, hfont: "Poppins", bfont: "Poppins", hweight: "700", fbg: "#1a1a1a" } },
    naija: { name: "Naija Green", desc: "Green header, rounded cards", v: { accent: "#008751", header: "custom", hbg: "#00492f", hink: "#ffffff", fbg: "#00331f", nav: "pill", radius: 10, hfont: "Montserrat", bfont: "Open Sans", hweight: "800", card: "#eef5f1" } },
    tech: { name: "Modern Tech", desc: "Purple accent, big radius, startup feel (The Verge-style)", v: { accent: "#5200ff", header: "light", nav: "pill", radius: 14, hfont: "Poppins", bfont: "Inter", hweight: "700", width: 1300, card: "#f4f2fb" } }
  };

  var cur = null, preview = /[?&]dgt_preview=1/.test(location.search);

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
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
  /* switch template but keep your words: logo, ticker, links, hidden parts, custom css */
  function withPreset(c, id) {
    var p = PRESETS[id]; if (!p) return c;
    var out = build({});
    ["brand1", "brand2", "logo", "logoH", "footerNote", "links", "hide", "cats", "ticker", "announce", "css"].forEach(function (k) { out[k] = clone(c[k]); });
    Object.keys(p.v).forEach(function (k) { out[k] = p.v[k]; });
    out.preset = id;
    return out;
  }

  function col(v, d) { return /^#[0-9a-f]{6}$/i.test(String(v || "")) ? v : d; }
  function num(v, a, b, d) { v = Number(v); return isNaN(v) ? d : Math.max(a, Math.min(b, v)); }
  function on(hex) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? "#111111" : "#ffffff";
  }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function okUrl(u) { return /^(https:\/\/|\/)\S+$/i.test(String(u || "")) || /^[\w.\-\/]+\.(png|jpe?g|svg|webp|gif)$/i.test(String(u || "")); }

  function css(c) {
    var h = (FONTS[c.hfont] || FONTS.Roboto)[0], b = (FONTS[c.bfont] || FONTS.Roboto)[0];
    var accent = col(c.accent, "#c8102e"), keep = /sport|yoruba/i.test(location.pathname);
    var hb, hi, bs = accent;
    if (c.header === "light") { hb = "var(--bg)"; hi = "var(--ink)"; }
    else if (c.header === "accent") { hb = accent; hi = on(accent); bs = hi; }
    else if (c.header === "custom") { hb = col(c.hbg, "#111111"); hi = col(c.hink, "#ffffff"); bs = accent; }
    else { hb = "#111111"; hi = "#ffffff"; }
    var fb = col(c.fbg, "#111111"), fi = col(c.fink, "#e6e6e6");
    var R = num(c.radius, 0, 28, 6), W = num(c.width, 1000, 1800, 1400), S = num(c.scale, 85, 125, 100);
    var hw = ["400", "500", "700", "800", "900"].indexOf(String(c.hweight)) > -1 ? c.hweight : "700";
    var o = [];
    o.push(":root{--bg:" + col(c.bg, "#ffffff") + ";--ink:" + col(c.ink, "#111111") + ";--muted:" + col(c.muted, "#5f5f5f") + ";--line:" + col(c.line, "#dcdcd8") + ";--card:" + col(c.card, "#f1f1f1") +
      ";--font:" + b + ";--dgt-on:" + on(accent) + ";--dgt-r:" + R + "px;--dgt-w:" + W + "px;--dgt-hb:" + hb + ";--dgt-hi:" + hi + ";--dgt-fb:" + fb + ";--dgt-fi:" + fi +
      (keep ? "" : ";--dg-accent:" + accent + ";--red:" + accent) + "}");
    o.push("html[data-theme=\"dark\"]{--bg:" + col(c.dbg, "#0f0f10") + ";--ink:" + col(c.dink, "#f2f2ef") + ";--muted:" + col(c.dmuted, "#a9a9a4") + ";--line:" + col(c.dline, "#2a2a2c") + ";--card:" + col(c.dcard, "#1a1a1c") +
      (keep ? "" : ";--red:color-mix(in srgb," + accent + " 72%,#ffffff)") + "}");
    o.push("html{font-size:" + S + "%}body{font-family:var(--font)}");
    /* headlines */
    var HF = ".t,.bt,.rwt,.tlt,.dev-t,.swt b,.lead h2,.cn-headline h1,.art h1,.sp-page,.lvh-cap h2,.cn-text .t,.cn-img .t,.cn-thumb .t,.mr a,.rel-t,.author-title,.topstory .bt";
    o.push(HF + "{font-family:" + h + "!important}");
    var HM = ".bt,.lead h2,.cn-headline h1,.art h1,.sp-page,.lvh-cap h2,.author-title,.topstory .bt";
    o.push(HM + "{font-weight:" + hw + "!important" + (c.hcase === "uppercase" ? ";text-transform:uppercase" : "") + "}");
    /* header */
    o.push(".sp-top{background:var(--dgt-hb)!important;color:var(--dgt-hi)!important" + (c.header === "light" ? ";border-bottom:1px solid var(--line)" : "") + "}");
    o.push(".sp-brand{color:var(--dgt-hi)!important}.sp-brand span:not(.logo-tag){color:" + bs + "!important}");
    o.push(".sp-top .sp-btn,.sp-desk-link{color:var(--dgt-hi)!important}.sp-top .sp-btn{border-color:color-mix(in srgb,var(--dgt-hi) 30%,transparent)!important}");
    /* page width, pictures */
    o.push("main,.sp-util .in,.sp-top .in,.sp-nav .in,.sp-search form,.sx .in,.art{max-width:var(--dgt-w)!important}.art{max-width:820px!important}");
    o.push(".ph img,.noimg,.lead,.swc,.rw .rwi img,.item .th img,.cn-thumb .th img,.cn-img .ph img,.hero-fig img,.rel-th img,.topstory .bph img,.big .bph img,.lvh-box,.side .box,.profile{border-radius:var(--dgt-r)!important}");
    /* buttons that use the main colour */
    o.push(".lead .tag,.sp-search button,.engage-btn.liked,.gm .gbtn:not(.ghost),.ap-btn{background:var(--dg-accent);color:var(--dgt-on)!important}");
    /* menu style */
    var n = c.nav;
    if (n === "pill") o.push(".sp-nav a{margin:7px 3px!important;padding:8px 15px!important;border-radius:999px;border-bottom:0!important}.sp-nav a.on{background:var(--dg-accent);color:var(--dgt-on)!important}");
    else if (n === "boxed") o.push(".sp-nav{background:var(--dgt-hb)!important;border-bottom:0!important}.sp-nav a{color:var(--dgt-hi)!important;opacity:.82;border-bottom:0!important;padding:14px 16px!important}.sp-nav a:hover{opacity:1}.sp-nav a.on{opacity:1;background:var(--dg-accent);color:var(--dgt-on)!important}");
    else if (n === "topbar") o.push(".sp-nav a{border-bottom:0!important;border-top:4px solid transparent!important}.sp-nav a.on{border-top-color:var(--dg-accent)!important}");
    /* footer */
    o.push(".sx{background:var(--dgt-fb)!important;color:var(--dgt-fi)!important}.sx-cols a,.sx-tag,.sx-copy{color:var(--dgt-fi)!important;opacity:.85}.sx-brand{color:var(--dgt-fi)!important}");
    /* hidden parts */
    var hid = [];
    Object.keys(HIDE).forEach(function (k) { if (c.hide && c.hide[k]) hid.push(HIDE[k][1]); });
    Object.keys(c.cats || {}).forEach(function (k) {
      if (c.cats[k] && /^[a-z0-9_-]+$/i.test(k)) hid.push(".sp-nav a[href$=\"#" + k + "\"]", ".sp-drawer a[href$=\"#" + k + "\"]");
    });
    if (hid.length) o.push(hid.join(",") + "{display:none!important}");
    /* ticker + announcement */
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

  function whenReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn();
  }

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
      a.className = "dgt-x"; a.href = l[1]; a.textContent = l[0];
      if (el.closest(".sp-drawer")) a.className += " dr-l";
      el.appendChild(a);
    });
  }
  var obs = [];
  function decorate() {
    var c = cur;
    [].forEach.call(document.querySelectorAll(".dgt-x,#dgt-ticker,#dgt-ann,.dgt-fn,#dgt-pv"), function (e) { e.remove(); });
    obs.forEach(function (o) { o.disconnect(); }); obs = [];
    [].forEach.call(document.querySelectorAll(".sp-brand,.dr-logo,.sx-brand"), function (a) {
      if (a.querySelector(".logo-tag")) return;
      if (a.getAttribute("data-orig") == null) a.setAttribute("data-orig", a.innerHTML);
      if (c && c.logo && okUrl(c.logo)) { a.innerHTML = '<img src="' + esc(c.logo) + '" alt="' + esc((c.brand1 + " " + c.brand2).trim() || "Logo") + '" style="height:' + num(c.logoH, 16, 90, 36) + 'px;width:auto;display:block">'; }
      else if (c && (c.brand1 || c.brand2)) a.innerHTML = esc(c.brand1) + "<span>" + (c.brand2 ? " " + esc(c.brand2) : "") + "</span>";
      else a.innerHTML = a.getAttribute("data-orig");
    });
    if (preview) { var pv = document.createElement("div"); pv.id = "dgt-pv"; pv.textContent = "Preview - not published yet"; document.body.appendChild(pv); }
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
    if (c.ticker && c.ticker.on && String(c.ticker.items).trim()) {
      var items = String(c.ticker.items).split("\n").map(function (x) { return x.trim(); }).filter(Boolean), len = 0;
      var html = items.map(function (x) {
        var p = x.split("|"), t = p[0].trim(), u = (p[1] || "").trim(); len += t.length;
        return /^(https?:\/\/|\/|[\w.\-]+\.html)/i.test(u) ? '<a class="it" href="' + esc(u) + '">' + esc(t) + "</a>" : '<span class="it">' + esc(t) + "</span>";
      }).join("");
      var tk = document.createElement("div"); tk.id = "dgt-ticker";
      tk.innerHTML = '<span class="lbl">' + esc(c.ticker.label || "Breaking") + '</span><div class="trk"><div class="mv" style="--d:' + Math.max(18, Math.round(len * 0.28)) + 's">' + html + "</div></div>";
      if (nav && nav.parentNode) nav.parentNode.insertBefore(tk, nav.nextSibling); else if (main) main.parentNode.insertBefore(tk, main);
    }
    if (c.announce && c.announce.on && String(c.announce.text).trim() && !sessionStorage.getItem("dgt_ann_x")) {
      var an = document.createElement("div"); an.id = "dgt-ann";
      var lk = okUrl(c.announce.link) || /^https?:\/\//i.test(c.announce.link || "") ? ' <a href="' + esc(c.announce.link) + '">Read more</a>' : "";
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

  function apply(raw) {
    var el = document.getElementById("dgt-style"), fl = document.getElementById("dgt-fonts");
    cur = raw ? build(raw) : null;
    if (!cur) { if (el) el.remove(); if (fl) fl.remove(); whenReady(decorate); return; }
    if (!el) { el = document.createElement("style"); el.id = "dgt-style"; document.documentElement.appendChild(el); }
    el.textContent = css(cur);
    var fam = [];
    [cur.hfont, cur.bfont].forEach(function (n) { var f = FONTS[n]; if (f && f[1] && fam.indexOf(f[1]) < 0) fam.push(f[1]); });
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

  window.DGT = { FONTS: FONTS, HIDE: HIDE, PRESETS: PRESETS, BASE: BASE, KEY: KEY, SK: SK, PKEY: PKEY, build: build, withPreset: withPreset, css: css, apply: apply };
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

  /* fetch the saved theme from the database and refresh the cache */
  var tries = 0;
  (function wait() {
    var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
    if (!sb) { if (++tries < 50) setTimeout(wait, 200); return; }
    sb.from("settings").select("value").eq("key", SK).maybeSingle().then(function (r) {
      var v = r && r.data && r.data.value ? String(r.data.value) : "", next = null;
      try { next = v ? JSON.parse(v) : null; } catch (e) {}
      var old = ""; try { old = localStorage.getItem(KEY) || ""; } catch (e) {}
      var now = next ? JSON.stringify(next) : "";
      if (now === old) return;
      try { if (now) localStorage.setItem(KEY, now); else localStorage.removeItem(KEY); } catch (e) {}
      apply(next);
    }, function () {});
  })();
})();
