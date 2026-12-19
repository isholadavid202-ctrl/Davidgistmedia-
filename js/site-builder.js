/* David Gist Media - Admin organiser + Site Builder v3 (no code needed).
   Separate designs for the Homepage, Sport and Yoruba sites, each with Desktop and Phone settings.
   Needs js/site-themes.js loaded first with window.DGT_NOAPPLY = true. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var app = $("app-view");
  if (!app) return;
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* =========================================================
     A. ADMIN ORGANISER: groups the long admin page into tabs
     ========================================================= */
  var OT = [["home", "🏠 Overview"], ["write", "✍️ Stories"], ["live", "📡 Live"], ["videos", "🎬 Videos"], ["people", "👥 Audience"], ["design", "🎨 Design"]];
  var otab = "home";
  try { otab = localStorage.getItem("dgo_tab") || "home"; } catch (e) {}
  var os = document.createElement("style");
  os.textContent = ".dgm-bar{display:none!important}.dgo-hide{display:none!important}" +
    ".dgo-bar{position:sticky;top:0;z-index:25;display:flex;align-items:center;gap:4px;overflow-x:auto;scrollbar-width:none;background:#111;border-radius:10px;padding:6px;margin:0 0 14px}.dgo-bar::-webkit-scrollbar{display:none}" +
    ".dgo-bar button{flex:0 0 auto;border:0;background:none;color:#cfcfcf;font-weight:700;font-size:.84rem;font-family:inherit;padding:9px 14px;border-radius:7px;cursor:pointer;white-space:nowrap}.dgo-bar button:hover{background:#262626;color:#fff}.dgo-bar button.on{background:#c8102e;color:#fff}" +
    ".dgo-bar .sp{flex:1}.dgo-bar a{flex:0 0 auto;color:#cfcfcf;text-decoration:none;font-size:.8rem;font-weight:700;padding:9px 10px;border-radius:7px}.dgo-bar a:hover{background:#262626;color:#fff}";
  document.head.appendChild(os);
  var bar = document.createElement("div");
  bar.className = "dgo-bar";
  bar.innerHTML = OT.map(function (t) { return '<button type="button" data-o="' + t[0] + '">' + t[1] + "</button>"; }).join("") +
    '<span class="sp"></span><a href="index.html" target="_blank" rel="noopener">View site ↗</a><a href="#" id="dgo-pw">Password</a>';
  app.insertBefore(bar, app.firstChild);
  function groupOf(el) {
    var id = el.id || "";
    if (id === "dgm-dash") return "home";
    if (id === "story-card" || id === "stories-card" || id === "admin-list") return "write";
    if (id === "live-card" || id === "live-head-card") return "live";
    if (id === "videos-card") return "videos";
    if (id === "subs-card" || id === "comments-card" || id === "badge-card") return "people";
    if (id === "builder-card" || id === "design-card") return "design";
    var h = el.querySelector && el.querySelector("h2"), t = h ? h.textContent.toLowerCase() : "";
    if (t.indexOf("live audio") > -1) return "live";
    if (t.indexOf("badge") > -1 || t.indexOf("verified") > -1) return "people";
    return null;
  }
  function arrange() {
    [].forEach.call(app.children, function (el) {
      if (el === bar) return;
      var g = groupOf(el);
      el.classList.toggle("dgo-hide", !!g && g !== otab);
    });
    [].forEach.call(bar.querySelectorAll("button"), function (b) { b.classList.toggle("on", b.getAttribute("data-o") === otab); });
  }
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-o]");
    if (b) { otab = b.getAttribute("data-o"); try { localStorage.setItem("dgo_tab", otab); } catch (x) {} arrange(); window.scrollTo(0, 0); }
    if (e.target.id === "dgo-pw") { e.preventDefault(); if (window.dgmChangePassword) window.dgmChangePassword(); }
  });
  new MutationObserver(function () { arrange(); }).observe(app, { childList: true });
  arrange();

  /* =========================================================
     B. SITE BUILDER (per site, per device)
     ========================================================= */
  var D = window.DGT, sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
  if (!D || !sb) return;

  var SITES = ["home", "sport", "yoruba"];
  var SN = { home: "Homepage", sport: "Sport", yoruba: "Yoruba" };
  var PAGES = { home: "index.html", sport: "sport.html", yoruba: "yoruba.html" };
  var ARTP = { home: "article.html", sport: "sport-article.html", yoruba: "yoruba-article.html" };
  var pg = "front", sample = {};
  var store = {}, touched = {}, site = "home", dev = "all", pvmode = "desk", timer = null, loaded = false;
  SITES.forEach(function (s) { store[s] = D.build(D.siteBase(s)); touched[s] = false; });

  function getIn(o, k) { var p = k.split("."); for (var i = 0; i < p.length; i++) { if (o == null || typeof o !== "object") return undefined; o = o[p[i]]; } return o; }
  function setIn(o, k, v) { var p = k.split("."); for (var i = 0; i < p.length - 1; i++) { if (!o[p[i]] || typeof o[p[i]] !== "object") o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
  function isOv(k) { return dev !== "all" && D.isOvr(k) && getIn(store[site][dev] || {}, k) !== undefined; }
  function get(k) {
    var c = store[site];
    if (dev !== "all" && D.isOvr(k)) { var o = getIn(c[dev] || {}, k); if (o !== undefined) return o; }
    var v = getIn(c, k); return v === undefined ? "" : v;
  }
  function set(k, v) {
    var c = store[site]; touched[site] = true;
    if (dev === "all" || !D.isOvr(k)) setIn(c, k, v);
    else { if (!c[dev]) c[dev] = {}; setIn(c[dev], k, v); }
  }
  function flat(o) { var n = 0; Object.keys(o || {}).forEach(function (k) { n += (o[k] && typeof o[k] === "object") ? flat(o[k]) : 1; }); return n; }

  var fams = [];
  Object.keys(D.FONTS).forEach(function (n) { if (D.FONTS[n][1]) fams.push(D.FONTS[n][1]); });
  var fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=" + fams.join("&family=") + "&display=swap"; document.head.appendChild(fl);

  var st = document.createElement("style");
  st.textContent =
    ".dgt-sites,.dgt-devs{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.dgt-sites button{flex:1 1 140px;border:2px solid #ddd;background:#fff;border-radius:10px;padding:11px 12px;font-weight:800;font-size:.92rem;cursor:pointer;font-family:inherit;color:#333}.dgt-sites button.on{border-color:#c8102e;background:#c8102e;color:#fff}.dgt-sites small{display:block;font-weight:600;font-size:.7rem;opacity:.8;margin-top:2px}" +
    ".dgt-devs button{flex:1 1 120px;border:1px solid #ccc;background:#fff;border-radius:8px;padding:9px 10px;font-weight:700;font-size:.82rem;cursor:pointer;font-family:inherit;color:#333}.dgt-devs button.on{background:#111;border-color:#111;color:#fff}" +
    ".dgt-scope{margin:6px 0 2px;padding:9px 12px;border-radius:8px;background:#f1f5ff;border:1px solid #c9d6ff;font-size:.82rem;color:#1c3a8a}.dgt-scope.off{background:#fff8e1;border-color:#f0d98a;color:#6b5600}" +
    ".dgt-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0 4px}.dgt-top .sp{flex:1}.dgt-top select{padding:7px 8px;border:1px solid #ccc;border-radius:6px;font-family:inherit;font-size:.8rem}" +
    ".dgt-tabs{display:flex;gap:2px;overflow-x:auto;margin:10px 0 14px;border-bottom:2px solid #111;scrollbar-width:none}.dgt-tabs button{flex:0 0 auto;border:0;background:none;padding:10px 13px;font-weight:700;font-size:.82rem;cursor:pointer;border-bottom:4px solid transparent;margin-bottom:-2px;font-family:inherit;color:#666;white-space:nowrap}.dgt-tabs button.on{color:#111;border-bottom-color:#c8102e}" +
    ".dgt-pane{display:none}.dgt-pane.on{display:block}.dgt-sec{margin:0 0 18px;padding:14px;border:1px solid #e3e3e3;border-radius:10px;background:#fafafa}.dgt-sec h3{margin:0 0 8px;font-size:.9rem}.dgt-sec>p{margin:0 0 10px;font-size:.8rem;color:#666}" +
    ".dgt-g{display:grid;gap:12px;grid-template-columns:1fr}@media(min-width:700px){.dgt-g{grid-template-columns:1fr 1fr}}" +
    ".dgt-f label{display:block;font-size:.8rem;font-weight:700;margin:0 0 4px}.dgt-f input[type=color]{width:62px;height:40px;padding:2px}.dgt-f input[type=range]{width:100%}.dgt-f small{color:#777;font-size:.74rem;display:block;margin-top:3px}" +
    "[data-k]:disabled{opacity:.45;cursor:not-allowed}[data-k].dgt-ov{outline:2px solid #c8102e;outline-offset:1px}" +
    ".dgt-ck{display:grid;gap:6px;grid-template-columns:1fr}@media(min-width:700px){.dgt-ck{grid-template-columns:1fr 1fr}}.dgt-ck label{display:flex;gap:8px;align-items:center;font-weight:400;font-size:.88rem}.dgt-ck input{width:auto;margin:0}" +
    ".dgt-tp{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(190px,1fr))}.dgt-t{border:2px solid #ddd;border-radius:10px;padding:0;background:#fff;cursor:pointer;text-align:left;overflow:hidden;font-family:inherit}.dgt-t.on{border-color:#c8102e;box-shadow:0 0 0 3px #c8102e30}.dgt-t .sw{height:58px;display:flex;flex-direction:column;justify-content:center;padding:0 10px;gap:3px}.dgt-t .sw b{font-size:.95rem;line-height:1}.dgt-t .sw i{display:block;height:4px;width:46px;border-radius:2px}.dgt-t .bd{padding:8px 10px;font-size:.74rem;color:#555;line-height:1.3}.dgt-t .bd b{display:block;color:#111;font-size:.86rem;margin-bottom:2px}" +
    ".dgt-pal{display:flex;flex-wrap:wrap;gap:8px}.dgt-pal button{width:44px;height:44px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px #bbb;cursor:pointer;padding:0}.dgt-pal button.on{box-shadow:0 0 0 3px #111}" +
    ".dgt-fonts{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}.dgt-fn{border:2px solid #ddd;border-radius:10px;background:#fff;padding:10px 12px;cursor:pointer;text-align:left;font-family:inherit}.dgt-fn.on{border-color:#c8102e;box-shadow:0 0 0 3px #c8102e30}.dgt-fn b{display:block;font-size:1.25rem;line-height:1.15;color:#111}.dgt-fn span{display:block;margin-top:4px;font-size:.7rem;color:#777;font-family:system-ui,sans-serif}" +
    ".dgt-hs{margin-top:12px;border:1px solid #ddd;border-radius:10px;padding:16px;background:#fff;color:#111}.dgt-hs .k{display:inline-block;padding:3px 8px;color:#fff;background:#c8102e;font-size:.72rem;font-weight:800}.dgt-hs h4{margin:8px 0 6px;font-size:1.6rem;line-height:1.15}.dgt-hs p{margin:0;color:#555;font-size:.92rem}" +
    ".dgt-pv{margin-top:6px;border:1px solid #ccc;border-radius:10px;overflow:hidden;background:#e9e9e9}.dgt-pvh{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 10px;background:#fff;border-bottom:1px solid #ddd}.dgt-pvh button,.dgt-pvh a{border:1px solid #ccc;background:#fff;border-radius:6px;padding:6px 11px;font-weight:700;font-size:.78rem;cursor:pointer;font-family:inherit;color:#111;text-decoration:none}.dgt-pvh button.on{background:#111;color:#fff;border-color:#111}" +
    ".dgt-pvw{margin:0 auto;overflow:hidden;background:#fff}.dgt-pvw iframe{border:0;display:block;background:#fff}" +
    "#builder-card.dgt-wide{width:min(1500px,96vw);max-width:none;position:relative;left:50%;transform:translateX(-50%)}#builder-card.dgt-wide .dgt-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;align-items:start}#builder-card.dgt-wide .dgt-pvbox{position:sticky;top:64px}" +
    ".dgt-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.dgt-pill{font-size:.78rem;font-weight:700;color:#777}";
  document.head.appendChild(st);

  function F(k, label, type, o) {
    o = o || {};
    var fr = o.for ? ' data-for="' + o.for + '"' : "", inner = "";
    if (type === "select") inner = '<select data-k="' + k + '">' + o.opts.map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + "</option>"; }).join("") + "</select>";
    else if (type === "textarea") inner = '<textarea data-k="' + k + '" style="min-height:' + (o.h || 90) + 'px" placeholder="' + esc(o.ph || "") + '"></textarea>';
    else if (type === "range") inner = '<input type="range" data-k="' + k + '" min="' + o.min + '" max="' + o.max + '" step="' + (o.step || 1) + '"><small data-v="' + k + '"></small>';
    else if (type === "check") return '<div class="dgt-f"' + fr + '><label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" data-k="' + k + '" style="width:auto;margin:0"> ' + esc(label) + "</label></div>";
    else inner = '<input type="' + type + '" data-k="' + k + '" placeholder="' + esc(o.ph || "") + '">';
    return '<div class="dgt-f"' + fr + "><label>" + esc(label) + "</label>" + inner + (o.hint ? "<small>" + esc(o.hint) + "</small>" : "") + "</div>";
  }
  function S(title, intro, body, forS) { return '<div class="dgt-sec"' + (forS ? ' data-for="' + forS + '"' : "") + "><h3>" + title + "</h3>" + (intro ? "<p>" + intro + "</p>" : "") + body + "</div>"; }
  var yn = [["no", "No"], ["yes", "Yes"]];
  var catsOpts = [].slice.call(($("category") || { options: [] }).options);
  var HOMEC = catsOpts.filter(function (o) { return o.value !== "sports" && o.value !== "yoruba"; }).map(function (o) { return [o.value, o.text]; });
  var SPORTC = [["football", "Football"], ["basketball", "Basketball"], ["athletics", "Athletics"], ["boxing", "Boxing & MMA"], ["tennis", "Tennis"], ["cricket", "Cricket"], ["rugby", "Rugby"], ["motorsport", "Motorsport"]];
  var YORC = [["nigeria", "Nàìjíríà"], ["politics", "Ìṣèlú"], ["sports", "Eré Ìdárayá"], ["entertainment", "Eré Ìnàjú"], ["business", "Ìṣòwò"], ["africa", "Áfíríkà"], ["world", "Àgbáyé"], ["health", "Ìlera"], ["education", "Ẹ̀kọ́"], ["technology", "Ìmọ̀ Ẹ̀rọ"], ["culture", "Àṣà"], ["local", "Ìròyìn Àdúgbò"]];
  function catGroup(list, forS) { return '<div class="dgt-ck" data-for="' + forS + '">' + list.map(function (o) { return '<label><input type="checkbox" data-k="cats.' + esc(o[0]) + '"> ' + esc(o[1]) + "</label>"; }).join("") + "</div>"; }
  var SHARED = { mostliked: 1, topbar: 1, ads: 1 };
  var hideHtml = Object.keys(D.HIDE).map(function (k) { return '<label data-for="' + (SHARED[k] ? "home sport yoruba" : "home") + '"><input type="checkbox" data-k="hide.' + k + '"> ' + esc(D.HIDE[k][0]) + "</label>"; }).join("");
  var palHtml = D.PALETTES.map(function (p) { return '<button type="button" data-ac="' + p[1] + '" title="' + p[0] + '" style="background:' + p[1] + '"></button>'; }).join("");
  var fontHtml = Object.keys(D.FONTS).map(function (n) { return '<button type="button" class="dgt-fn" data-font="' + esc(n) + '"><b style="font-family:' + D.FONTS[n][0].replace(/"/g, "'") + '">Breaking news</b><span>' + esc(n) + "</span></button>"; }).join("");
  var fontOpts = Object.keys(D.FONTS).map(function (n) { return [n, n]; });

  var panes = {
    tpl: S("Templates", "Pick a starting design for the site shown above. With \"All devices\" it applies to desktop and phone; with Desktop or Phone selected it only changes that device.", '<div class="dgt-tp" id="dgt-tp"></div>'),
    col: S("12 brand colours", "One tap changes the main colour (tags, buttons, active menu, slider tags).", '<div class="dgt-pal" id="dgt-pal">' + palHtml + "</div>") +
      S("Fine-tune colours", "", '<div class="dgt-g">' + F("accent", "Main brand colour", "color") + F("bg", "Page background", "color") + F("ink", "Text colour", "color") + F("muted", "Small text colour", "color") + F("line", "Lines", "color") + F("card", "Grey boxes / bands", "color") + "</div>") +
      S("Header & footer", "", '<div class="dgt-g">' + F("header", "Header style", "select", { opts: [["auto", "Original (dark on phone, white on computer)"], ["dark", "Dark (black)"], ["light", "Light (white)"], ["accent", "Main colour"], ["custom", "Custom colours"]] }) + F("hbg", "Custom header colour", "color") + F("hink", "Custom header text colour", "color") + F("fbg", "Footer colour", "color") + F("fink", "Footer text colour", "color") + "</div>") +
      S("Dark mode colours", "Used when a visitor taps the moon button.", '<div class="dgt-g">' + F("dbg", "Background", "color") + F("dink", "Text", "color") + F("dcard", "Boxes", "color") + F("dline", "Lines", "color") + F("dmuted", "Small text", "color") + "</div>"),
    hd: S("Headline font", "Each style gives your headlines their own face. Tap one.", '<div class="dgt-fonts" id="dgt-fonts">' + fontHtml + "</div>") +
      S("Headline look", "", '<div class="dgt-g">' + F("hweight", "Boldness", "select", { opts: [["400", "Light"], ["500", "Medium"], ["700", "Bold"], ["800", "Extra bold"], ["900", "Black"]], hint: "Single-weight fonts (Bebas, Anton, Abril...) ignore this." }) + F("hcase", "Letters", "select", { opts: [["none", "Normal"], ["uppercase", "ALL CAPITALS"]] }) + F("hspace", "Letter spacing", "select", { opts: [["-0.02", "Tight"], ["0", "Normal"], ["0.02", "Wide"], ["0.04", "Extra wide"]] }) + F("hitalic", "Italic headlines", "select", { opts: yn }) + F("hdeco", "Headline decoration", "select", { opts: [["none", "None"], ["bar", "Accent bar on the left"], ["under", "Accent line under the title"]] }) + "</div>" +
        '<div class="dgt-hs" id="dgt-hs"><span class="k">Politics</span><h4>This is how your headlines will look</h4><p>And this is the body text under it.</p></div>') +
      S("Body text", "", '<div class="dgt-g">' + F("bfont", "Body font", "select", { opts: fontOpts }) + F("scale", "Text size across the site", "range", { min: 85, max: 125 }) + "</div>"),
    art: S("Story layout", "How a single story page is arranged. Phone and desktop can be different: pick the device above first.", '<div class="dgt-g">' + F("art.layout", "Layout", "select", { opts: [["cnn", "News (share icons left, ad column right)"], ["centered", "Centered (big picture, one column)"], ["sidebar", "With sidebar (Most popular beside the story)"], ["simple", "Simple (one narrow column)"]] }) + F("art.hero", "Main picture", "select", { opts: [["natural", "Natural shape"], ["wide", "Wide crop (16:9)"]] }) + F("art.share", "Share icons", "select", { opts: [["rail", "Left of the text (desktop) / above it (phone)"], ["inline", "Row above the text"], ["hidden", "Hide"]] }) + "</div>") +
      S("Headline", "", '<div class="dgt-g">' + F("art.titlesize", "Headline size", "select", { opts: [["m", "Medium"], ["l", "Large"], ["xl", "Extra large"]] }) + F("art.bar", "Accent mark", "select", { opts: [["bar", "Accent bar beside the headline"], ["under", "Accent line under it"], ["none", "None"]] }) + "</div>") +
      S("Story text", "", '<div class="dgt-g">' + F("art.bodyfont", "Text font", "select", { opts: [["serif", "Newspaper serif"], ["theme", "Same as the site body font"]] }) + F("art.bodysize", "Text size", "range", { min: 16, max: 24 }) + F("art.lineh", "Line spacing", "select", { opts: [["1.5", "Tight"], ["1.65", "Normal"], ["1.8", "Airy"]] }) + "</div>") +
      S("Extras", "", '<div class="dgt-g">' + F("art.upnext", "Show \"Up next\" stories", "check") + F("art.popular", "Show \"Most popular\"", "check") + F("art.avatar", "Show the author picture", "check") + F("art.progress", "Reading progress bar", "check") + "</div>") +
      S("Advertisement slot", "Paste your AdSense ad unit number to show an ADVERTISEMENT block inside the story (and in the right column of the News layout). Same on every device.", '<div class="dgt-g">' + F("art.adslot", "AdSense ad unit number", "text", { ph: "1234567890" }) + F("art.adafter", "Show after paragraph", "select", { opts: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]] }) + "</div>"),
    sld: S("Slider", "A sliding feature strip. On the Homepage it sits in the middle (or top); on Sport and Yoruba it sits at the top and shows that site's stories.", '<div class="dgt-g">' + F("slider.on", "Show the slider", "check") + F("slider.arrows", "Show arrows (big style)", "check") + F("slider.excerpt", "Show the summary line", "check") + "</div>") +
      S("Slider design", "", '<div class="dgt-g">' + F("slider.style", "Style", "select", { opts: [["hero", "Big picture slides"], ["cards", "Swipe cards"]] }) + F("slider.pos", "Where", "select", { opts: [["middle", "Middle of the homepage"], ["top", "Top of the homepage"]], for: "home" }) + F("slider.height", "Height (big style)", "select", { opts: [["short", "Short"], ["medium", "Medium"], ["tall", "Tall"]] }) + F("slider.title", "Heading above it", "text", { ph: "Featured stories" }) + F("slider.count", "How many stories", "range", { min: 3, max: 10 }) + F("slider.speed", "Seconds per slide", "range", { min: 3, max: 12 }) + "</div>") +
      S("Which stories", "Stories need a main picture to appear.", '<div class="dgt-g">' + F("slider.source", "Pick from", "select", { opts: [["featured", "Featured stories first, then latest"], ["latest", "Latest stories"], ["category", "One section only"]] }) + F("slider.cat", "Section (if chosen above)", "select", { opts: HOMEC, for: "home" }) + "</div>"),
    lay: S("Layout", "", '<div class="dgt-g">' + F("radius", "Rounded corners (pictures, boxes)", "range", { min: 0, max: 28 }) + F("width", "Page width (computers)", "range", { min: 1000, max: 1800, step: 50 }) + F("nav", "Menu style", "select", { opts: [["underline", "Underline"], ["pill", "Rounded pills"], ["boxed", "Boxed bar"], ["topbar", "Top line"]] }) + F("mode", "Default look for new visitors", "select", { opts: [["user", "Light (visitor can switch)"], ["dark", "Dark (visitor can switch)"], ["light", "Always start light"]] }) + "</div>"),
    brd: S("Logo", "Homepage logo only (Sport and Yoruba keep their own logo tag).", '<div class="dgt-g">' + F("brand1", "Logo first word", "text", { ph: "David" }) + F("brand2", "Logo second part (coloured)", "text", { ph: "Gist Media" }) + F("logo", "Logo picture link (optional)", "text", { ph: "https://.../logo.png", hint: "If filled, the picture replaces the text logo." }) + F("logoH", "Logo picture height", "range", { min: 16, max: 90 }) + "</div>", "home") +
      S("Menu & footer", "", F("links", "Extra menu links (one per line: Label | link)", "textarea", { ph: "Advertise | contact.html\nJobs | https://example.com/jobs", h: 80 }) + F("footerNote", "Extra line in the footer", "text", { ph: "Registered in Nigeria. Contact: news@example.com" })),
    hom: S("Hide parts of the page", "Tick anything you want to hide on this site.", '<div class="dgt-ck">' + hideHtml + "</div>") +
      S("Hide sections from the menu", "", catGroup(HOMEC, "home") + catGroup(SPORTC, "sport") + catGroup(YORC, "yoruba")),
    alr: S("Breaking news ticker", "Scrolls under the menu.", '<div class="dgt-g">' + F("ticker.on", "Show the ticker", "check") + F("ticker.label", "Label", "text", { ph: "BREAKING" }) + F("ticker.bg", "Ticker colour", "color") + "</div>" + F("ticker.items", "Headlines (one per line, optional link: Headline | article.html?slug=...)", "textarea", { h: 100 })) +
      S("Announcement bar", "Shows at the very top; visitors can close it.", '<div class="dgt-g">' + F("announce.on", "Show the bar", "check") + F("announce.bg", "Bar colour", "color") + "</div>" + F("announce.text", "Message", "text") + F("announce.link", "Link (optional)", "text", { ph: "https://..." })),
    adv: S("Custom CSS", "For developers. Applies on this site only. Leave empty if unsure.", F("css", "Custom CSS", "textarea", { h: 160, ph: ".lead h2{letter-spacing:-.02em}" })) +
      S("Backup", "Saves all three sites together.", '<div class="dgt-act"><button type="button" class="dgm-mini" id="dgt-exp">Download theme backup</button><label class="dgm-mini" style="cursor:pointer">Restore from backup<input type="file" id="dgt-imp" accept=".json" hidden></label></div>')
  };
  var TABS = [["tpl", "🎨 Templates"], ["col", "🌈 Colours"], ["hd", "✍️ Headlines & fonts"], ["art", "📰 Article pages"], ["sld", "🖼️ Slider"], ["lay", "📐 Layout"], ["brd", "🏷️ Logo & menu"], ["hom", "👁️ Show / hide"], ["alr", "📢 Ticker & alerts"], ["adv", "⚙️ Advanced"]];

  var card = document.createElement("div");
  card.className = "admin-card"; card.id = "builder-card";
  card.innerHTML = "<h2>Site Builder</h2>" +
    '<p style="font-size:.82rem;color:#666;margin:0">Each site has its own design. Pick the <b>site</b>, then the <b>device</b>, then change anything. Nothing goes live until you press <b>Publish</b>.</p>' +
    '<div class="dgt-sites" id="dgt-sites"><button type="button" data-s="home">🌍 Homepage<small>davidgistmedia</small></button><button type="button" data-s="sport">⚽ Sport<small>Davidgistmedia Sports</small></button><button type="button" data-s="yoruba">🟢 Yoruba<small>Davidgistmedia Yorùbá</small></button></div>' +
    '<div class="dgt-devs" id="dgt-devs"><button type="button" data-dv="all">🖥️📱 All devices</button><button type="button" data-dv="desktop">🖥️ Desktop only</button><button type="button" data-dv="mobile">📱 Phone only</button></div>' +
    '<div class="dgt-scope" id="dgt-scope"></div>' +
    '<div class="dgt-top"><button class="primary" type="button" id="dgt-pub" style="margin:0">Publish</button><button type="button" class="dgm-mini" id="dgt-reset">Back to original</button><button type="button" class="dgm-mini" id="dgt-clear">Make this device match All devices</button>' +
    '<select id="dgt-copyto"><option value="">Copy design to...</option></select><button type="button" class="dgm-mini" id="dgt-copy">Copy</button><button type="button" class="dgm-mini" id="dgt-wide">Side-by-side preview</button><span class="sp"></span><span class="dgt-pill" id="dgt-status"></span></div>' +
    '<div class="dgt-tabs" id="dgt-tabs">' + TABS.map(function (t, i) { return '<button type="button" data-t="' + t[0] + '" class="' + (i ? "" : "on") + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<div class="dgt-body"><div class="dgt-ctl">' + TABS.map(function (t, i) { return '<div class="dgt-pane' + (i ? "" : " on") + '" id="dgt-p-' + t[0] + '">' + panes[t[0]] + "</div>"; }).join("") + "</div>" +
    '<div class="dgt-pvbox"><div class="dgt-pv"><div class="dgt-pvh"><b style="font-size:.78rem">Live preview</b><select id="dgt-pg"><option value="front">Front page</option><option value="art">A story page</option></select><button type="button" data-pm="desk" class="on">Computer</button><button type="button" data-pm="phone">Phone</button><button type="button" id="dgt-dark">Dark / light</button><a id="dgt-open" target="_blank" rel="noopener" href="index.html?dgt_preview=1">New tab</a></div><div class="dgt-pvw" id="dgt-pvw"><iframe id="dgt-frame" title="Preview"></iframe></div></div></div></div>';
  var anchor = $("design-card");
  if (anchor && anchor.parentNode === app) app.insertBefore(card, anchor); else app.appendChild(card);
  arrange();

  function say(t, ok) { var s = $("dgt-status"); s.textContent = t || ""; s.style.color = ok ? "#1a7f37" : "#b00020"; }

  function chrome() {
    [].forEach.call(card.querySelectorAll("#dgt-sites button"), function (b) { b.classList.toggle("on", b.getAttribute("data-s") === site); });
    var c = store[site];
    [].forEach.call(card.querySelectorAll("#dgt-devs button"), function (b) {
      var d = b.getAttribute("data-dv"), n = d === "all" ? 0 : flat(c[d]);
      b.classList.toggle("on", d === dev);
      b.textContent = (d === "all" ? "🖥️📱 All devices" : d === "desktop" ? "🖥️ Desktop only" : "📱 Phone only") + (n ? " (" + n + ")" : "");
    });
    var sc = $("dgt-scope"), nm = SN[site] + (dev === "all" ? " · all devices" : dev === "desktop" ? " · desktop only (screens 900px and wider)" : " · phone only (screens under 900px)");
    sc.className = "dgt-scope" + (touched[site] ? "" : " off");
    sc.innerHTML = "<b>Editing: " + esc(nm) + "</b>" + (touched[site] ? "" : " — this site still has its original design. Change anything below to start a custom design.") +
      (dev !== "all" ? "<br>Fields with a red outline are different from All devices. Greyed fields can only be set under All devices." : "");
    $("dgt-clear").style.display = dev === "all" ? "none" : "";
    var cp = $("dgt-copyto"); cp.innerHTML = '<option value="">Copy design to...</option>' + SITES.filter(function (s) { return s !== site; }).map(function (s) { return '<option value="' + s + '">' + SN[s] + "</option>"; }).join("");
    [].forEach.call(card.querySelectorAll("[data-for]"), function (n) { n.style.display = n.getAttribute("data-for").split(" ").indexOf(site) > -1 ? "" : "none"; });
    $("dgt-open").href = PAGES[site] + "?dgt_preview=1";
  }
  function drawTemplates() {
    $("dgt-tp").innerHTML = Object.keys(D.PRESETS).map(function (id) {
      var p = D.build(D.withPreset(D.build(D.siteBase(site)), id, site)), hb = p.header === "light" ? p.bg : p.header === "accent" ? p.accent : p.header === "custom" ? p.hbg : "#111111", hi = p.header === "light" ? p.ink : p.header === "custom" ? p.hink : "#fff";
      var fam = D.FONTS[p.hfont][0].replace(/"/g, "'");
      return '<button type="button" class="dgt-t' + (dev === "all" && store[site].preset === id && touched[site] ? " on" : "") + '" data-p="' + id + '"><div class="sw" style="background:' + hb + ";color:" + hi + '"><b style="font-family:' + fam + ";font-weight:" + (p.hweight === "400" ? 400 : 700) + (p.hcase === "uppercase" ? ";text-transform:uppercase" : "") + '">David Gist</b><i style="background:' + p.accent + '"></i></div><div class="bd"><b>' + esc(D.PRESETS[id].name) + "</b>" + esc(D.PRESETS[id].desc) + "</div></button>";
    }).join("");
  }
  function sample() {
    var h = $("dgt-hs"); if (!h) return;
    var hh = h.querySelector("h4"), hf = get("hfont"), f = D.FONTS[hf] || D.FONTS.Roboto, single = ["Bebas Neue", "Anton", "Archivo Black", "Abril Fatface", "DM Serif Display"].indexOf(hf) > -1, ac = get("accent");
    hh.style.fontFamily = f[0]; hh.style.fontWeight = single ? 400 : get("hweight"); hh.style.letterSpacing = get("hspace") + "em";
    hh.style.fontStyle = get("hitalic") === "yes" ? "italic" : "normal"; hh.style.textTransform = get("hcase") === "uppercase" ? "uppercase" : "none";
    hh.style.borderLeft = get("hdeco") === "bar" ? "6px solid " + ac : "0"; hh.style.paddingLeft = get("hdeco") === "bar" ? "12px" : "0";
    hh.style.borderBottom = get("hdeco") === "under" ? "4px solid " + ac : "0";
    h.querySelector(".k").style.background = ac;
    h.querySelector("p").style.fontFamily = (D.FONTS[get("bfont")] || D.FONTS.Roboto)[0];
  }
  function marks() {
    var hf = get("hfont"), ac = String(get("accent")).toLowerCase();
    [].forEach.call(card.querySelectorAll("[data-font]"), function (b) { b.classList.toggle("on", b.getAttribute("data-font") === hf); });
    [].forEach.call(card.querySelectorAll("[data-ac]"), function (b) { b.classList.toggle("on", b.getAttribute("data-ac").toLowerCase() === ac); });
    sample();
  }
  function fill() {
    [].forEach.call(card.querySelectorAll("[data-k]"), function (el) {
      var k = el.getAttribute("data-k"), v = get(k);
      if (el.type === "checkbox") el.checked = !!v;
      else if (el.type === "color") el.value = /^#[0-9a-f]{6}$/i.test(v || "") ? v : (k === "ticker.bg" || k === "announce.bg" ? "#c8102e" : "#000000");
      else el.value = v == null ? "" : v;
      el.disabled = dev !== "all" && !D.isOvr(k);
      el.classList.toggle("dgt-ov", isOv(k));
      var s = card.querySelector('[data-v="' + k + '"]'); if (s) s.textContent = v;
    });
    chrome(); drawTemplates(); marks();
  }

  function payload() { var p = { v: 3 }; SITES.forEach(function (s) { if (touched[s]) p[s] = store[s]; }); return p; }
  function push() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      try { localStorage.setItem(D.PKEY, JSON.stringify(payload())); } catch (e) {}
      var f = $("dgt-frame"); if (f && f.contentWindow) f.contentWindow.postMessage({ dgt: payload() }, location.origin);
    }, 150);
  }
  function layoutPreview() {
    var wrap = $("dgt-pvw"), fr = $("dgt-frame"), mode = dev === "mobile" ? "phone" : dev === "desktop" ? "desk" : pvmode;
    var H = card.classList.contains("dgt-wide") ? Math.max(480, window.innerHeight - 210) : 640;
    var avail = Math.max(300, wrap.parentNode.clientWidth);
    [].forEach.call(card.querySelectorAll("[data-pm]"), function (b) { b.classList.toggle("on", b.getAttribute("data-pm") === mode); });
    if (mode === "phone") { wrap.style.width = "390px"; wrap.style.maxWidth = "100%"; wrap.style.height = H + "px"; fr.style.width = "390px"; fr.style.height = H + "px"; fr.style.transform = "none"; }
    else { var s = Math.min(1, avail / 1280); wrap.style.width = "100%"; wrap.style.maxWidth = "none"; wrap.style.height = H + "px"; fr.style.width = "1280px"; fr.style.height = Math.round(H / s) + "px"; fr.style.transform = "scale(" + s + ")"; fr.style.transformOrigin = "0 0"; }
  }
  async function getSample(s) {
    if (sample[s] !== undefined) return sample[s];
    var q = sb.from("articles").select("slug").order("published_at", { ascending: false }).limit(1);
    if (s === "sport") q = q.eq("category", "sports"); else if (s === "yoruba") q = q.eq("category", "yoruba"); else q = q.not("category", "in", "(sports,yoruba)");
    try { var r = await q; sample[s] = r && r.data && r.data[0] ? r.data[0].slug : ""; } catch (e) { sample[s] = ""; }
    return sample[s];
  }
  async function loadFrame() {
    try { localStorage.setItem(D.PKEY, JSON.stringify(payload())); } catch (e) {}
    var url = PAGES[site] + "?dgt_preview=1";
    if (pg === "art") { var sl = await getSample(site); if (sl) url = ARTP[site] + "?slug=" + encodeURIComponent(sl) + "&dgt_preview=1"; else { pg = "front"; $("dgt-pg").value = "front"; say("No published " + SN[site] + " story to preview yet.", false); } }
    $("dgt-frame").src = url; $("dgt-open").href = url; layoutPreview();
  }
  window.addEventListener("resize", layoutPreview);

  function onEdit(e) {
    var el = e.target, k = el.getAttribute && el.getAttribute("data-k");
    if (!k || el.disabled) return;
    var v = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
    set(k, v);
    var s = card.querySelector('[data-v="' + k + '"]'); if (s) s.textContent = v;
    el.classList.toggle("dgt-ov", isOv(k));
    chrome(); marks(); push();
  }
  card.addEventListener("input", onEdit); card.addEventListener("change", onEdit);
  card.addEventListener("click", function (e) {
    var T = function (sel) { return e.target.closest(sel); };
    var t = T("[data-t]"), p = T("[data-p]"), f = T("[data-font]"), a = T("[data-ac]"), s = T("[data-s]"), d = T("[data-dv]"), pm = T("[data-pm]");
    if (t) {
      [].forEach.call(card.querySelectorAll("#dgt-tabs button"), function (b) { b.classList.toggle("on", b === t); });
      [].forEach.call(card.querySelectorAll(".dgt-pane"), function (n) { n.classList.toggle("on", n.id === "dgt-p-" + t.getAttribute("data-t")); });
      var want = t.getAttribute("data-t") === "art" ? "art" : "front";
      if (want !== pg) { pg = want; $("dgt-pg").value = pg; loadFrame(); }
    }
    if (s) { site = s.getAttribute("data-s"); fill(); loadFrame(); }
    if (d) { dev = d.getAttribute("data-dv"); fill(); layoutPreview(); }
    if (pm) { pvmode = pm.getAttribute("data-pm"); layoutPreview(); }
    if (p) {
      var id = p.getAttribute("data-p"); touched[site] = true;
      if (dev === "all") store[site] = D.withPreset(store[site], id, site); else store[site][dev] = D.presetStyle(id, site);
      fill(); push();
    }
    if (f) { set("hfont", f.getAttribute("data-font")); fill(); push(); }
    if (a) { set("accent", a.getAttribute("data-ac")); fill(); push(); }
    if (e.target.id === "dgt-wide") { card.classList.toggle("dgt-wide"); e.target.textContent = card.classList.contains("dgt-wide") ? "Stacked preview" : "Side-by-side preview"; setTimeout(layoutPreview, 50); }
    if (e.target.id === "dgt-dark") { try { var r = $("dgt-frame").contentDocument.documentElement; if (r.getAttribute("data-theme") === "dark") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", "dark"); } catch (x) {} }
    if (e.target.id === "dgt-clear") { store[site][dev] = {}; fill(); push(); say("Now matches All devices.", true); }
    if (e.target.id === "dgt-copy") {
      var to = $("dgt-copyto").value; if (!to) { say("Choose where to copy to.", false); return; }
      if (!confirm("Copy the " + SN[site] + " colours, fonts and layout (including desktop and phone settings) to " + SN[to] + "?")) return;
      var src = store[site], dst = store[to];
      D.STYLEKEYS.forEach(function (k) { dst[k] = src[k]; });
      dst.preset = src.preset; dst.mode = src.mode; dst.art = JSON.parse(JSON.stringify(src.art || {})); dst.desktop = JSON.parse(JSON.stringify(src.desktop || {})); dst.mobile = JSON.parse(JSON.stringify(src.mobile || {}));
      touched[to] = true; say("Copied to " + SN[to] + ". Open its tab to check, then Publish.", true);
    }
  });
  $("dgt-frame").addEventListener("load", push);
  $("dgt-pg").addEventListener("change", function () { pg = this.value; loadFrame(); });

  async function save(text) {
    var u = await sb.from("settings").update({ value: text }).eq("key", D.SK).select();
    if (u.error) throw u.error;
    if (!u.data || !u.data.length) { var i = await sb.from("settings").insert({ key: D.SK, value: text }); if (i.error) throw i.error; }
    try { if (text) localStorage.setItem(D.KEY, text); else localStorage.removeItem(D.KEY); } catch (e) {}
  }
  $("dgt-pub").addEventListener("click", async function () {
    var b = this, p = payload(); b.disabled = true; say("Publishing...", true);
    try { await save(Object.keys(p).length > 1 ? JSON.stringify(p) : ""); say("Published (all three sites). Refresh a site to see it.", true); } catch (e) { say("Couldn't save: " + ((e && e.message) || "try again."), false); }
    b.disabled = false;
  });
  $("dgt-reset").addEventListener("click", function () {
    if (!confirm("Put " + SN[site] + " back to its original design? (Press Publish afterwards to make it live.)")) return;
    store[site] = D.build(D.siteBase(site)); touched[site] = false; fill(); push(); say(SN[site] + " is back to original. Press Publish to make it live.", true);
  });
  $("dgt-exp").addEventListener("click", function () {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(payload(), null, 2)], { type: "application/json" }));
    a.download = "dgm-theme-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(a); a.click(); a.remove();
  });
  function loadStore(s) {
    SITES.forEach(function (k) { store[k] = D.build(Object.assign(D.siteBase(k), (s && s[k]) || {})); touched[k] = !!(s && s[k]); });
  }
  $("dgt-imp").addEventListener("change", function () {
    var f = this.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { try { var j = JSON.parse(r.result); loadStore(j.v === 3 ? j : { home: j }); fill(); loadFrame(); say("Backup loaded. Press Publish to go live.", true); } catch (e) { say("That file isn't a valid theme backup.", false); } };
    r.readAsText(f);
  });

  async function begin() {
    if (loaded) return; loaded = true;
    try { var r = await sb.from("settings").select("key,value").in("key", [D.SK, D.OLD]); loadStore(D.parseStore(r && r.data)); } catch (e) { loadStore(null); }
    fill(); loadFrame();
  }
  fill(); layoutPreview();
  sb.auth.getSession().then(function (r) { if (r && r.data && r.data.session) begin(); });
  sb.auth.onAuthStateChange(function (ev, s) { setTimeout(function () { if (ev === "SIGNED_OUT") loaded = false; else if (s) begin(); }, 0); });
})();
