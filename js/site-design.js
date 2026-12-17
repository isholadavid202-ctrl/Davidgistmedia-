/* =====================================================
   David Gist Media - Site design (no code)
   Reads the design you saved in the admin page (Settings table, key "site_design")
   and applies it to the homepage and the story page.
   Put this file in the js/ folder.
   ===================================================== */
(function () {
  var KEY = "dgm_design_v1";

  /* font name -> [CSS font-family, Google Fonts name (empty = already on the phone)] */
  var FONTS = {
    "Roboto": ['Roboto,system-ui,-apple-system,"Segoe UI",Arial,sans-serif', "Roboto:wght@400;500;700;900"],
    "Inter": ['Inter,system-ui,-apple-system,"Segoe UI",Arial,sans-serif', "Inter:wght@400;500;700;900"],
    "Montserrat": ['Montserrat,system-ui,Arial,sans-serif', "Montserrat:wght@400;500;700;900"],
    "Poppins": ['Poppins,system-ui,Arial,sans-serif', "Poppins:wght@400;500;700;900"],
    "Oswald": ['Oswald,"Arial Narrow",Arial,sans-serif', "Oswald:wght@400;500;700"],
    "Merriweather": ['Merriweather,Georgia,"Times New Roman",serif', "Merriweather:wght@400;700;900"],
    "Playfair Display": ['"Playfair Display",Georgia,"Times New Roman",serif', "Playfair+Display:wght@400;500;700;900"],
    "Lora": ['Lora,Georgia,"Times New Roman",serif', "Lora:wght@400;500;700"],
    "Source Serif 4": ['"Source Serif 4",Georgia,"Times New Roman",serif', "Source+Serif+4:wght@400;600;700;900"],
    "Georgia": ['Georgia,"Times New Roman",serif', ""],
    "System": ['system-ui,-apple-system,"Segoe UI",Arial,sans-serif', ""]
  };

  /* things the owner can hide: key -> CSS selectors */
  var HIDE = {
    weather: ["#dgm-weather"],
    features: ["#dgm-features"],
    news: ["#dgm-news"],
    videos: ["#video-home"],
    podcasts: ["#podcast-home"],
    install: ["#dgm-install"],
    dev: [".dev"],
    games: ['#sp-nav a[href="#games"]', '#drawer-in a[href="#games"]']
  };

  /* every headline on the site */
  var HEADLINES = [".t", ".rwt", ".tlt", ".dev-t", ".swt b", ".big .bt", ".cn-text .t", ".cn-img .t", ".cn-thumb .t",
    ".item .t", ".pic .t", ".mr a", ".topstory .bt", ".lead h2", ".cn-headline h1", ".lvh-cap h2", ".sp-page",
    ".big.plain .bt", ".art h1", ".rel-t", ".lead-story h1", ".secondary-item h3", ".story-card h3"];

  function hex(v) { return /^#[0-9a-f]{6}$/i.test(String(v || "")) ? String(v) : ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function sanitize(c) {
    c = c || {};
    var o = {};
    o.accent = hex(c.accent);
    o.bar = hex(c.bar);
    o.hfont = FONTS[c.hfont] ? c.hfont : "";
    o.bfont = FONTS[c.bfont] ? c.bfont : "";
    o.hweight = ["400", "500", "700", "900"].indexOf(String(c.hweight)) > -1 ? String(c.hweight) : "";
    o.scale = [90, 100, 110, 120].indexOf(Number(c.scale)) > -1 ? Number(c.scale) : 100;
    o.brand1 = String(c.brand1 || "").slice(0, 30);
    o.brand2 = String(c.brand2 || "").slice(0, 30);
    o.hide = {};
    Object.keys(HIDE).forEach(function (k) { o.hide[k] = !!(c.hide && c.hide[k]); });
    o.hideCats = (Array.isArray(c.hideCats) ? c.hideCats : []).filter(function (k) { return /^[a-z]{2,20}$/.test(String(k)); }).slice(0, 40);
    return o;
  }

  function build(raw) {
    var c = sanitize(raw), css = [];
    var H = HEADLINES.map(function (s) { return "body " + s; }).join(",");
    if (c.accent) css.push("html:root:root{--dg-accent:" + c.accent + ";--red:" + c.accent + "}");
    if (c.bar) css.push("@media (max-width:899px){body .sp-top{background:" + c.bar + "}}");
    if (c.bfont) css.push("html:root:root{--font:" + FONTS[c.bfont][0] + ";--serif:" + FONTS[c.bfont][0] + "}body{font-family:" + FONTS[c.bfont][0] + "}");
    if (c.hfont) css.push(H + "{font-family:" + FONTS[c.hfont][0] + "}");
    if (c.hweight) css.push(H + "{font-weight:" + c.hweight + "}");
    if (c.scale !== 100) css.push("html{font-size:" + c.scale + "%}");
    Object.keys(HIDE).forEach(function (k) {
      if (c.hide[k]) css.push(HIDE[k].map(function (s) { return "body " + s; }).join(",") + "{display:none !important}");
    });
    c.hideCats.forEach(function (k) {
      css.push('body #sp-nav a[data-k="' + k + '"],body #drawer-in a[href="#' + k + '"]{display:none !important}');
    });
    var fams = [];
    [c.hfont, c.bfont].forEach(function (n) { if (n && FONTS[n][1] && fams.indexOf(FONTS[n][1]) === -1) fams.push(FONTS[n][1]); });
    return { css: css.join("\n"), gf: fams.join("&family="), b1: c.brand1, b2: c.brand2 };
  }

  function apply(r) {
    var st = document.getElementById("dgm-design");
    if (!st) { st = document.createElement("style"); st.id = "dgm-design"; document.head.appendChild(st); }
    st.textContent = r.css || "";
    var early = document.getElementById("dgm-design-early");
    if (early && early.parentNode) early.parentNode.removeChild(early);
    var lk = document.getElementById("dgm-design-font");
    if (r.gf) {
      if (!lk) { lk = document.createElement("link"); lk.id = "dgm-design-font"; lk.rel = "stylesheet"; document.head.appendChild(lk); }
      lk.href = "https://fonts.googleapis.com/css2?family=" + r.gf + "&display=swap";
    } else if (lk && lk.parentNode) { lk.parentNode.removeChild(lk); }
    if (r.b1 || r.b2) {
      var html = esc(r.b1) + (r.b2 ? "<span> " + esc(r.b2) + "</span>" : "");
      [].slice.call(document.querySelectorAll(".sp-brand,.dr-logo")).forEach(function (el) { el.innerHTML = html; });
    }
  }

  function load() {
    var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
    if (!sb) return;
    sb.from("settings").select("value").eq("key", "site_design").maybeSingle().then(function (r) {
      var cfg = null;
      try { cfg = JSON.parse((r && r.data && r.data.value) || "null"); } catch (e) {}
      var res = build(cfg || {});
      try { localStorage.setItem(KEY, JSON.stringify(res)); } catch (e) {}
      apply(res);
    }, function () {});
  }

  window.DGD = { KEY: KEY, FONTS: FONTS, HIDE: HIDE, build: build, sanitize: sanitize, apply: apply };

  if (!window.DGD_ADMIN) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load); else load();
  }
})();
