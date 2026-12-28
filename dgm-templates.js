/* David Gist Media templates: 12 colours x 7 letterings x 5 layouts x 3 headline styles = 1,260.
   Chosen in Admin > News templates. "Original" means nothing is changed. */
(function () {
  var COLOURS = [["Red","#c8102e"],["Crimson","#a50034"],["Royal blue","#1746b4"],["Navy","#0b2e59"],["Sky","#0369a1"],["Teal","#0f766e"],
    ["Green","#166534"],["Orange","#c2410c"],["Gold","#92650a"],["Purple","#6b21a8"],["Magenta","#a21c6b"],["Slate","#334155"]];
  var FONTS = [["Roboto","Roboto","Roboto"],["Inter","Inter","Inter"],["Franklin","Libre Franklin","Libre Franklin"],["Merriweather","Merriweather","Source Sans 3"],
    ["Playfair","Playfair Display","Source Sans 3"],["Noto Serif","Noto Serif","Inter"],["Oswald","Oswald","Roboto"]];
  var LAYOUTS = ["Classic","Cards","Compact","Magazine","Dark header"];
  var WEIGHTS = [["Light",500,1],["Standard",700,1],["Large",700,1.12]];
  var PLACES = [["home","Homepage"],["article","Article page"],["author","Author page"],["other","All other pages"]];

  function parse(id) {
    var m = String(id || "").match(/^(\d+)-(\d+)-(\d+)-(\d+)$/);
    if (!m || !COLOURS[m[1]] || !FONTS[m[2]] || !LAYOUTS[m[3]] || !WEIGHTS[m[4]]) return null;
    return { c: +m[1], f: +m[2], l: +m[3], w: +m[4] };
  }
  function name(id) {
    var t = parse(id);
    return t ? [COLOURS[t.c][0], FONTS[t.f][0], LAYOUTS[t.l], WEIGHTS[t.w][0]].join(" \u00b7 ") : "Original";
  }
  function all() {
    var out = [];
    COLOURS.forEach(function (_, c) { FONTS.forEach(function (_, f) { LAYOUTS.forEach(function (_, l) { WEIGHTS.forEach(function (_, w) { out.push([c, f, l, w].join("-")); }); }); }); });
    return out;
  }
  function fontUrl(f) {
    var fams = [FONTS[f][1], FONTS[f][2]].filter(function (x, i, a) { return a.indexOf(x) === i; });
    return "https://fonts.googleapis.com/css2?family=" + fams.map(function (x) { return x.replace(/ /g, "+") + ":wght@400;500;700"; }).join("&family=") + "&display=swap";
  }
  function css(id) {
    var t = parse(id);
    if (!t) return "";
    var col = COLOURS[t.c][1], head = "'" + FONTS[t.f][1] + "',sans-serif", body = "'" + FONTS[t.f][2] + "',sans-serif", w = WEIGHTS[t.w][1], z = WEIGHTS[t.w][2];
    var H = "html body :is(h1,h2,h3,.t,.rwt,.tlt,.dev-t,.swt b,.bt,.mr a)";
    var s = "html:root,html[data-theme]{--dg-accent:" + col + ";--red:" + col + "}" +
      "html[data-theme=dark]{--red:color-mix(in srgb," + col + " 55%,#fff)}" +
      "html body{font-family:" + body + " !important;--font:" + body + ";--serif:" + body + "}" +
      H + "{font-family:" + head + " !important;font-weight:" + w + " !important}" +
      "html body :is(h1,.topstory .bt,.lead h2){font-size:" + (1.65 * z).toFixed(2) + "rem !important;line-height:1.22 !important}" +
      "html body :is(.t,.rwt,.tlt,.dev-t,.big .bt,article h2){font-size:" + (1.08 * z).toFixed(2) + "rem !important;line-height:1.35 !important}" +
      "html body :is(.kick,.lvh-cat){color:var(--red)}" +
      "html body :is(.sp-nav a.on){border-bottom-color:" + col + " !important}" +
      "html body .head::before{background:" + col + " !important}";
    /* the story page (article-view.js) */
    s += "html body .ax{--ax-body:" + body + "}" +
      "html body h1.ax-title{font-size:calc(clamp(1.75rem,5vw,2.9rem) * " + z + ") !important;line-height:1.15 !important}" +
      "html body .ax-text p{font-family:" + body + " !important}" +
      "html body :is(.ax-unt,.ax-pl a,.ax-h){font-family:" + head + " !important;font-weight:" + w + " !important}";
    if (t.l === 1) s += "html body :is(.ax-un,.ax-pop,.comment-gate){border:1px solid var(--line) !important;border-radius:12px;padding:12px !important;margin-bottom:12px}";
    if (t.l === 2) s += "html body .ax-text p{margin-bottom:.8em !important}html body .ax-un{padding-top:8px !important;padding-bottom:8px !important}";
    if (t.l === 3) s += "@media(max-width:899px){html body .ax-un{display:block !important}html body .ax-un .im{display:block;margin-bottom:8px}html body .ax-un .im img{aspect-ratio:16/9 !important}}";
    if (t.l === 1) s += "html body :is(.pic,.item,.rw,.big,.topstory,.tl){border:1px solid var(--line) !important;border-radius:12px;padding:12px !important;margin-bottom:12px;box-shadow:0 2px 10px rgba(0,0,0,.07)}" +
      "html body :is(img){border-radius:8px}";
    if (t.l === 2) s += "html body :is(.pic,.item,.rw,.tl){padding-top:10px !important;padding-bottom:10px !important}" +
      "html body :is(.sec,.cols){margin-top:14px !important;padding-top:10px !important}html body :is(.big,.topstory){padding-top:8px !important;padding-bottom:12px !important}html body :is(.topstory .bx,.big .bx){display:none}";
    if (t.l === 3) s += "@media(max-width:899px){html body :is(.pic,.item,.rw){display:flex !important;flex-direction:column !important;gap:8px}" +
      "html body :is(.pic .ph,.item .th,.rw .rwi){flex:none !important;width:100%}html body :is(.pic .ph img,.item .th img,.rw .rwi img){aspect-ratio:16/9 !important}}" +
      "html body :is(img){border-radius:0 !important}";
    if (t.l === 4) s += "html body :is(.sp-top){background:" + col + " !important;color:#fff !important}" +
      "html body .sp-top :is(.sp-brand,.sp-brand span,.sp-btn,#menu-btn,#search-btn,.sp-desk-link){color:#fff !important}" +
      "html body .sp-top .sp-btn{border-color:rgba(255,255,255,.4) !important}html body > header{border-top:6px solid " + col + "}";
    return s;
  }

  window.DGMT = { COLOURS: COLOURS, FONTS: FONTS, LAYOUTS: LAYOUTS, WEIGHTS: WEIGHTS, PLACES: PLACES, parse: parse, name: name, all: all, css: css, fontUrl: fontUrl };
  if (window.DGMT_ADMIN) return;

  /* ---------- on the public pages: use the template chosen for this place ---------- */
  var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (/^(admin|staff)/.test(file)) return;
  var place = file === "index.html" || file === "" ? "home" : /^article/.test(file) ? "article" : /^author/.test(file) ? "author" : "other";
  var KEY = "dgm_templates_v1";
  function apply(map) {
    var id = map && map[place], t = parse(id);
    var st = document.getElementById("dgm-tpl-css"), ln = document.getElementById("dgm-tpl-font");
    if (!t) { if (st) st.remove(); if (ln) ln.remove(); return; }
    if (!st) { st = document.createElement("style"); st.id = "dgm-tpl-css"; }
    if (!ln) { ln = document.createElement("link"); ln.id = "dgm-tpl-font"; ln.rel = "stylesheet"; }
    ln.href = fontUrl(t.f); st.textContent = css(id);
    var root = document.body || document.head;
    root.appendChild(ln); root.appendChild(st);
  }
  try { apply(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  var tries = 0;
  function load() {
    if (typeof supabaseClient === "undefined") { if (++tries < 40) setTimeout(load, 250); return; }
    supabaseClient.from("settings").select("value").eq("key", "news_templates").maybeSingle().then(function (r) {
      if (!r || r.error) return;
      var v = (r.data && r.data.value) || "{}";
      try { localStorage.setItem(KEY, v); } catch (e) {}
      try { apply(JSON.parse(v)); } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load); else load();
})();
