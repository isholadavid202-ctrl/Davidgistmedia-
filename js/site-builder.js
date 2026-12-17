/* David Gist Media - Site Builder panel for admin.html (no code needed). Needs js/site-themes.js loaded first with window.DGT_NOAPPLY = true. */
(function () {
  "use strict";
  var D = window.DGT, sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
  var app = document.getElementById("app-view");
  if (!D || !sb || !app) return;
  var $ = function (id) { return document.getElementById(id); };
  var cfg = D.build({}), timer = null, loaded = false;

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function get(k) { var p = k.split("."), o = cfg; for (var i = 0; i < p.length; i++) { if (o == null) return ""; o = o[p[i]]; } return o; }
  function set(k, v) { var p = k.split("."), o = cfg; for (var i = 0; i < p.length - 1; i++) { if (!o[p[i]] || typeof o[p[i]] !== "object") o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }

  var st = document.createElement("style");
  st.textContent = ".dgt-tabs{display:flex;gap:4px;overflow-x:auto;margin:12px 0;border-bottom:2px solid #111;scrollbar-width:none}.dgt-tabs button{flex:0 0 auto;border:0;background:none;padding:10px 14px;font-weight:700;font-size:.85rem;cursor:pointer;border-bottom:4px solid transparent;margin-bottom:-2px;font-family:inherit;color:#666}.dgt-tabs button.on{color:#111;border-bottom-color:#c8102e}" +
    ".dgt-pane{display:none}.dgt-pane.on{display:block}.dgt-g{display:grid;gap:12px;grid-template-columns:1fr}@media(min-width:700px){.dgt-g{grid-template-columns:1fr 1fr}}" +
    ".dgt-f label{display:block;font-size:.82rem;font-weight:700;margin:0 0 4px}.dgt-f input[type=color]{width:60px;height:40px;padding:2px}.dgt-f input[type=range]{width:100%}.dgt-f small{color:#777;font-size:.75rem;display:block;margin-top:3px}" +
    ".dgt-ck{display:grid;gap:6px;grid-template-columns:1fr}@media(min-width:700px){.dgt-ck{grid-template-columns:1fr 1fr}}.dgt-ck label{display:flex;gap:8px;align-items:center;font-weight:400;font-size:.9rem}.dgt-ck input{width:auto;margin:0}" +
    ".dgt-tp{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))}.dgt-t{border:2px solid #ddd;border-radius:10px;padding:0;background:#fff;cursor:pointer;text-align:left;overflow:hidden;font-family:inherit}.dgt-t.on{border-color:#c8102e;box-shadow:0 0 0 2px #c8102e33}.dgt-t .sw{height:46px;display:flex;align-items:center;padding:0 10px;gap:8px;font-weight:700;font-size:.8rem}.dgt-t .sw i{width:14px;height:14px;border-radius:50%;display:inline-block}.dgt-t .bd{padding:9px 10px;font-size:.78rem;color:#555}.dgt-t .bd b{display:block;color:#111;font-size:.9rem;margin-bottom:2px}" +
    ".dgt-pv{margin-top:18px;border:1px solid #ccc;border-radius:10px;overflow:hidden;background:#eee}.dgt-pvh{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 10px;background:#fff;border-bottom:1px solid #ddd}.dgt-pvh button,.dgt-pvh select,.dgt-pvh a{border:1px solid #ccc;background:#fff;border-radius:6px;padding:6px 11px;font-weight:700;font-size:.8rem;cursor:pointer;font-family:inherit;color:#111;text-decoration:none}.dgt-pvw{margin:0 auto;width:100%;transition:width .2s}.dgt-pvw iframe{width:100%;height:600px;border:0;background:#fff;display:block}" +
    ".dgt-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}";
  document.head.appendChild(st);

  var FONTL = Object.keys(D.FONTS);
  function F(k, label, type, o) {
    o = o || {};
    var inner = "";
    if (type === "select") inner = '<select data-k="' + k + '">' + o.opts.map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + "</option>"; }).join("") + "</select>";
    else if (type === "textarea") inner = '<textarea data-k="' + k + '" style="min-height:' + (o.h || 90) + 'px" placeholder="' + esc(o.ph || "") + '"></textarea>';
    else if (type === "range") inner = '<input type="range" data-k="' + k + '" min="' + o.min + '" max="' + o.max + '" step="' + (o.step || 1) + '"><small data-v="' + k + '"></small>';
    else if (type === "check") return '<div class="dgt-f"><label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" data-k="' + k + '" style="width:auto;margin:0"> ' + esc(label) + "</label></div>";
    else inner = '<input type="' + type + '" data-k="' + k + '" placeholder="' + esc(o.ph || "") + '">';
    return '<div class="dgt-f"><label>' + esc(label) + "</label>" + inner + (o.hint ? "<small>" + esc(o.hint) + "</small>" : "") + "</div>";
  }
  var fontOpts = FONTL.map(function (n) { return [n, n]; });

  var cats = [].slice.call(($("category") || { options: [] }).options).filter(function (o) { return o.value !== "sports" && o.value !== "yoruba"; });
  var hideHtml = Object.keys(D.HIDE).map(function (k) { return '<label><input type="checkbox" data-k="hide.' + k + '"> ' + esc(D.HIDE[k][0]) + "</label>"; }).join("");
  var catHtml = cats.map(function (o) { return '<label><input type="checkbox" data-k="cats.' + esc(o.value) + '"> ' + esc(o.text) + "</label>"; }).join("");

  var panes = {
    tpl: '<p style="font-size:.85rem;color:#666">Pick a template as a starting point. Your logo name, ticker, links and hidden parts are kept. Then fine-tune in the other tabs.</p><div class="dgt-tp" id="dgt-tp"></div>',
    col: '<div class="dgt-g">' + F("accent", "Main brand colour", "color") + F("bg", "Page background", "color") + F("ink", "Text colour", "color") + F("muted", "Small text colour", "color") + F("line", "Lines", "color") + F("card", "Grey boxes / bands", "color") + "</div>" +
      '<h3 style="margin:18px 0 8px;font-size:.95rem">Header &amp; footer</h3><div class="dgt-g">' + F("header", "Header style", "select", { opts: [["dark", "Dark (black)"], ["light", "Light (white)"], ["accent", "Main colour"], ["custom", "Custom colours"]] }) + F("hbg", "Custom header colour", "color") + F("hink", "Custom header text colour", "color") + F("fbg", "Footer colour", "color") + F("fink", "Footer text colour", "color") + "</div>" +
      '<h3 style="margin:18px 0 8px;font-size:.95rem">Dark mode colours</h3><div class="dgt-g">' + F("dbg", "Background", "color") + F("dink", "Text", "color") + F("dcard", "Boxes", "color") + F("dline", "Lines", "color") + F("dmuted", "Small text", "color") + "</div>",
    fnt: '<div class="dgt-g">' + F("hfont", "Headline font", "select", { opts: fontOpts }) + F("bfont", "Body font", "select", { opts: fontOpts }) + F("hweight", "Headline boldness", "select", { opts: [["400", "Light"], ["500", "Medium"], ["700", "Bold"], ["800", "Extra bold"], ["900", "Black"]] }) + F("hcase", "Headline letters", "select", { opts: [["none", "Normal"], ["uppercase", "ALL CAPITALS"]] }) + F("scale", "Text size across the site", "range", { min: 85, max: 125 }) + "</div>",
    lay: '<div class="dgt-g">' + F("radius", "Rounded corners (pictures, boxes)", "range", { min: 0, max: 28 }) + F("width", "Page width (computers)", "range", { min: 1000, max: 1800, step: 50 }) + F("nav", "Menu style", "select", { opts: [["underline", "Underline"], ["pill", "Rounded pills"], ["boxed", "Boxed bar"], ["topbar", "Top line"]] }) + F("mode", "Default look for new visitors", "select", { opts: [["user", "Light (visitor can switch)"], ["dark", "Dark (visitor can switch)"], ["light", "Always start light"]] }) + "</div>",
    brd: '<div class="dgt-g">' + F("brand1", "Logo first word", "text", { ph: "David" }) + F("brand2", "Logo second part (coloured)", "text", { ph: "Gist Media" }) + F("logo", "Logo picture link (optional)", "text", { ph: "https://.../logo.png", hint: "If filled, the picture replaces the text logo." }) + F("logoH", "Logo picture height", "range", { min: 16, max: 90 }) + "</div>" +
      F("footerNote", "Extra line in the footer", "text", { ph: "Registered in Nigeria. Contact: news@example.com" }) +
      F("links", "Extra menu links (one per line: Label | link)", "textarea", { ph: "Advertise | contact.html\nJobs | https://example.com/jobs", h: 80 }),
    hom: '<p style="font-size:.85rem;color:#666">Tick anything you want to hide.</p><div class="dgt-ck">' + hideHtml + '</div><h3 style="margin:18px 0 8px;font-size:.95rem">Hide sections from the menu</h3><div class="dgt-ck">' + catHtml + "</div>",
    alr: '<h3 style="margin:0 0 8px;font-size:.95rem">Breaking news ticker (scrolls under the menu)</h3><div class="dgt-g">' + F("ticker.on", "Show the ticker", "check") + F("ticker.label", "Label", "text", { ph: "BREAKING" }) + F("ticker.bg", "Ticker colour", "color") + "</div>" +
      F("ticker.items", "Headlines (one per line, optional link: Headline | article.html?slug=...)", "textarea", { h: 100 }) +
      '<h3 style="margin:18px 0 8px;font-size:.95rem">Announcement bar (very top)</h3><div class="dgt-g">' + F("announce.on", "Show the bar", "check") + F("announce.bg", "Bar colour", "color") + "</div>" + F("announce.text", "Message", "text") + F("announce.link", "Link (optional)", "text", { ph: "https://..." }),
    adv: F("css", "Custom CSS (advanced, optional)", "textarea", { h: 160, ph: ".lead h2{letter-spacing:-.02em}", hint: "Applies on every public page. Leave empty if unsure." }) + '<div class="dgt-act"><button type="button" class="dgm-mini" id="dgt-exp">Download theme backup</button><label class="dgm-mini" style="cursor:pointer">Restore from backup<input type="file" id="dgt-imp" accept=".json" hidden></label></div>'
  };
  var TABS = [["tpl", "Templates"], ["col", "Colours"], ["fnt", "Fonts"], ["lay", "Layout"], ["brd", "Logo & links"], ["hom", "Show / hide"], ["alr", "Ticker & alerts"], ["adv", "Advanced"]];

  var card = document.createElement("div");
  card.className = "admin-card"; card.id = "builder-card";
  card.innerHTML = "<h2>Site Builder</h2>" +
    '<p style="font-size:.85rem;color:#666;margin-bottom:4px">Change the whole look of your site without code: templates, colours, fonts, menu, ticker and more. The preview below updates as you click. Nothing goes live until you press <b>Publish design</b>.</p>' +
    '<div class="dgt-tabs" id="dgt-tabs">' + TABS.map(function (t, i) { return '<button type="button" data-t="' + t[0] + '" class="' + (i ? "" : "on") + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    TABS.map(function (t, i) { return '<div class="dgt-pane' + (i ? "" : " on") + '" id="dgt-p-' + t[0] + '">' + panes[t[0]] + "</div>"; }).join("") +
    '<div class="dgt-act"><button class="primary" type="button" id="dgt-pub">Publish design</button><button type="button" class="primary" id="dgt-reset" style="background:#eee;color:#111">Go back to the original site</button></div><p class="admin-status" id="dgt-status"></p>' +
    '<div class="dgt-pv"><div class="dgt-pvh"><b style="font-size:.8rem">Live preview</b><select id="dgt-page"><option value="index.html">Home page</option><option value="sport.html">Sport</option><option value="yoruba.html">Yoruba</option></select><button type="button" data-w="100%">Computer</button><button type="button" data-w="390px">Phone</button><button type="button" id="dgt-dark">Dark / light</button><a id="dgt-open" target="_blank" rel="noopener" href="index.html?dgt_preview=1">Open in new tab</a></div><div class="dgt-pvw" id="dgt-pvw"><iframe id="dgt-frame" title="Preview"></iframe></div></div>';
  var anchor = $("design-card");
  if (anchor && anchor.parentNode === app) app.insertBefore(card, anchor); else app.appendChild(card);
  var navBar = document.querySelector(".dgm-bar");
  if (navBar) { var a = document.createElement("a"); a.href = "#builder-card"; a.textContent = "Site Builder"; var d = navBar.querySelector('a[href="#design-card"]'); navBar.insertBefore(a, d || null); }

  function say(t, ok) { var s = $("dgt-status"); s.textContent = t || ""; s.style.color = ok ? "#1a7f37" : "#b00020"; }

  function drawTemplates() {
    $("dgt-tp").innerHTML = Object.keys(D.PRESETS).map(function (id) {
      var p = D.build(D.withPreset(D.build({}), id)), hb = p.header === "light" ? p.bg : p.header === "accent" ? p.accent : p.header === "custom" ? p.hbg : "#111111", hi = p.header === "light" ? p.ink : p.header === "custom" ? p.hink : "#fff";
      return '<button type="button" class="dgt-t' + (cfg.preset === id ? " on" : "") + '" data-p="' + id + '"><div class="sw" style="background:' + hb + ";color:" + hi + '"><i style="background:' + p.accent + '"></i>David Gist</div><div class="bd"><b>' + esc(D.PRESETS[id].name) + "</b>" + esc(D.PRESETS[id].desc) + "</div></button>";
    }).join("");
  }
  function fill() {
    [].forEach.call(card.querySelectorAll("[data-k]"), function (el) {
      var v = get(el.getAttribute("data-k"));
      if (el.type === "checkbox") el.checked = !!v; else el.value = v == null ? "" : v;
      var s = card.querySelector('[data-v="' + el.getAttribute("data-k") + '"]'); if (s) s.textContent = v;
    });
    ["accent", "ticker.bg", "announce.bg"].forEach(function (k) { var el = card.querySelector('[data-k="' + k + '"]'); if (el && !/^#/.test(get(k))) el.value = k === "accent" ? "#c8102e" : "#c8102e"; });
    drawTemplates();
  }
  function push() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      try { localStorage.setItem(D.PKEY, JSON.stringify(cfg)); } catch (e) {}
      var f = $("dgt-frame"); if (f && f.contentWindow) f.contentWindow.postMessage({ dgt: cfg }, location.origin);
    }, 150);
  }
  function loadFrame() { var f = $("dgt-frame"), p = $("dgt-page").value; try { localStorage.setItem(D.PKEY, JSON.stringify(cfg)); } catch (e) {} f.src = p + "?dgt_preview=1"; $("dgt-open").href = p + "?dgt_preview=1"; }

  card.addEventListener("input", onEdit); card.addEventListener("change", onEdit);
  function onEdit(e) {
    var el = e.target, k = el.getAttribute && el.getAttribute("data-k");
    if (!k) return;
    var v = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
    set(k, v);
    var s = card.querySelector('[data-v="' + k + '"]'); if (s) s.textContent = v;
    push();
  }
  card.addEventListener("click", function (e) {
    var t = e.target.closest("[data-t]"), p = e.target.closest("[data-p]"), w = e.target.closest("[data-w]");
    if (t) {
      [].forEach.call(card.querySelectorAll("#dgt-tabs button"), function (b) { b.classList.toggle("on", b === t); });
      [].forEach.call(card.querySelectorAll(".dgt-pane"), function (n) { n.classList.toggle("on", n.id === "dgt-p-" + t.getAttribute("data-t")); });
    }
    if (p) { cfg = D.withPreset(cfg, p.getAttribute("data-p")); fill(); push(); }
    if (w) $("dgt-pvw").style.width = w.getAttribute("data-w");
    if (e.target.id === "dgt-dark") { var f = $("dgt-frame"); try { var r = f.contentDocument.documentElement; if (r.getAttribute("data-theme") === "dark") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", "dark"); } catch (x) {} }
  });
  $("dgt-page").addEventListener("change", loadFrame);
  $("dgt-frame").addEventListener("load", push);

  async function save(text) {
    var u = await sb.from("settings").update({ value: text }).eq("key", D.SK).select();
    if (u.error) throw u.error;
    if (!u.data || !u.data.length) { var i = await sb.from("settings").insert({ key: D.SK, value: text }); if (i.error) throw i.error; }
    try { if (text) localStorage.setItem(D.KEY, text); else localStorage.removeItem(D.KEY); } catch (e) {}
  }
  $("dgt-pub").addEventListener("click", async function () {
    var b = this; b.disabled = true; say("Publishing...", true);
    try { await save(JSON.stringify(cfg)); say("Published. Open your site and refresh to see it.", true); } catch (e) { say("Couldn't save: " + ((e && e.message) || "try again."), false); }
    b.disabled = false;
  });
  $("dgt-reset").addEventListener("click", async function () {
    if (!confirm("Remove the theme and go back to the original site design?")) return;
    try { await save(""); cfg = D.build({}); fill(); push(); say("Back to the original design.", true); } catch (e) { say("Couldn't reset: " + ((e && e.message) || "try again."), false); }
  });
  $("dgt-exp").addEventListener("click", function () {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" }));
    a.download = "dgm-theme-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(a); a.click(); a.remove();
  });
  $("dgt-imp").addEventListener("change", function () {
    var f = this.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { try { cfg = D.build(JSON.parse(r.result)); fill(); push(); say("Backup loaded. Press Publish design to make it live.", true); } catch (e) { say("That file isn't a valid theme backup.", false); } };
    r.readAsText(f);
  });

  async function begin() {
    if (loaded) return; loaded = true;
    try { var r = await sb.from("settings").select("value").eq("key", D.SK).maybeSingle(); var v = r && r.data && r.data.value; cfg = D.build(v ? JSON.parse(v) : {}); } catch (e) { cfg = D.build({}); }
    fill(); loadFrame();
  }
  fill();
  sb.auth.getSession().then(function (r) { if (r && r.data && r.data.session) begin(); });
  sb.auth.onAuthStateChange(function (ev, s) { setTimeout(function () { if (ev === "SIGNED_OUT") loaded = false; else if (s) begin(); }, 0); });
})();
