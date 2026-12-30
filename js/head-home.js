/* David Gist Media: one homepage look for Videos, Podcasts, Episode, Live and Live Audio */
(function () {
  var R = "#c20f18";
  var css = `
  :root{--dg-bg:#fff;--dg-ink:#141414;--dg-muted:#666;--dg-line:#e3e3e3;--dg-card:#f4f4f4}
  html[data-theme="dark"]{--dg-bg:#101010;--dg-ink:#f0f0f0;--dg-muted:#a6a6a2;--dg-line:#2b2b2b;--dg-card:#1b1b1b}
  html,html body,html body.dark-mode{background:var(--dg-bg)!important;color:var(--dg-ink)!important;font-family:Roboto,system-ui,Arial,sans-serif}
  html body .sp-util,html body .sp-desk-link,html body .sp-spacer{display:none!important}
  html body .sp-top{background:${R}!important;color:#fff;border:0}
  html body .sp-top .hd-in{display:block!important;position:relative;max-width:980px!important;padding:9px 8px 7px!important;text-align:center}
  html body .sp-top .sp-brand{display:block;margin:0;color:#fff;white-space:normal;font-size:1rem}
  .dg-logo{display:block;width:96px;margin:0 auto;padding:4px 6px;background:#fff;border-radius:4px}
  .dg-logo img{display:block;width:100%;height:auto}
  .dg-logo b{display:block;background:${R};color:#fff;font:900 1.5rem/1.35 Arial,sans-serif;letter-spacing:.12em}
  .dg-tag{display:block;margin-top:5px;font:500 clamp(.6rem,2.9vw,.72rem)/1.35 Roboto,Arial,sans-serif;letter-spacing:.01em;white-space:nowrap;color:#fff}
  html body .sp-top .sp-btn{position:absolute;top:9px;width:36px;height:36px;border:0;color:#fff!important}
  html body #menu-btn{left:8px}html body #search-btn{left:46px}html body #theme-toggle-btn{right:8px}
  html body .sp-nav{background:#121212!important;border:0!important}
  html body .sp-nav .hd-in{max-width:980px!important;padding:0 8px!important}
  html body .sp-nav a{padding:14px 14px 11px;font-size:.86rem;font-weight:700;text-transform:uppercase;color:#fff!important;border-bottom:3px solid transparent}
  html body .sp-nav a.on{border-bottom-color:${R}}
  html body .sp-search{background:transparent;border:0}
  html body .sp-search form{max-width:980px!important;padding:12px 14px 0!important}
  html body .sp-search input{border-radius:3px}
  html body #drawer:not([hidden]){display:block!important;position:fixed;inset:0;z-index:200;overflow-y:auto;border:0;background:var(--dg-bg)}
  body:has(#drawer:not([hidden])){overflow:hidden}
  html body #drawer .hd-in{display:block!important;max-width:640px!important;margin:0 auto;padding:0 0 40px!important}
  .dg-top{position:relative;background:${R};padding:9px 8px 7px;text-align:center}
  .dg-x{position:absolute;left:8px;top:9px;width:36px;height:36px;border:0;background:none;color:#fff;font-size:1.8rem}
  html body #drawer .hd-in a{display:block;padding:13px 16px;border:0;border-bottom:1px solid var(--dg-line);color:var(--dg-ink);font-size:.9rem;font-weight:700;text-transform:uppercase}

  html body .pc-bar{background:transparent;color:#fff;max-width:980px;margin:24px auto 0;padding:0 14px;border:0}
  html body .pc-bar span,html body .pc-sec h2{display:table;margin:0;padding:8px 12px;background:${R};color:#fff;font-size:.88rem;font-weight:700;text-transform:uppercase}
  html body .pc-bar{border-bottom:0}
  html body .pc-bar span{box-shadow:none}
  html body .pc-sec,html body main{max-width:980px!important;margin-left:auto;margin-right:auto;padding-left:14px!important;padding-right:14px!important}
  html body .pc-sec h2{width:100%;background:linear-gradient(${R},${R}) left/0 0 no-repeat;border-bottom:3px solid ${R};padding:0}
  html body .pc-sec h2::before{content:none}
  html body .pc-sec h2{color:${R}}
  html body .pc-hero{background:transparent!important;max-width:980px;margin:0 auto}
  html body .la-card,html body .lv-stage,html body .ep-stage,html body .ep-info h1{color:var(--dg-ink)!important}
  html body h1,html body .pc-item h3,html body .lcard h3,html body .lv-off h2{font-family:"Noto Serif",Georgia,serif;font-weight:700}
  html body .lv-player.off{background:var(--dg-card);border-color:var(--dg-line)}
  html body .lv-off,html body .lv-off p{color:var(--dg-ink)}
  html body .lv-btn,html body .lv-share,html body .ep-hero .engage-btn{color:var(--dg-ink)!important;border-color:var(--dg-ink)}
  html body .lv-btn.solid,html body .la-play,html body #ep-play{background:${R}!important;color:#fff!important;border-color:${R}}
  html body .lv-pill.off{background:#555;color:#fff}

  html body .vh-tabs{max-width:980px;border-color:var(--dg-line)}
  html body .vh-tabs button{color:var(--dg-muted)}
  html body .vh-tabs button.on{color:var(--dg-ink);border-bottom-color:${R}}
  #short-feed,.modal,.sheet{color:#fff}
  #short-feed .empty{color:var(--dg-muted)}
  html body .bar .act{background:#1a1a1a;color:#fff}

  html body #site-footer{background:#121212}
  html body #site-footer *{background-color:transparent!important;color:#e8e8e8!important}`;
  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=Noto+Serif:wght@700&display=swap";
  document.head.appendChild(font);
  var style = document.createElement("style");
  style.textContent = css + "html:not(.dg-ready) .sp-brand,html:not(.dg-ready) .sp-nav a{visibility:hidden}";
  document.head.appendChild(style);

  var KEY = "dg_logo_v1", TAG = "Your source for breaking news and entertainment news";
  function saved() { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function logo(src) {
    return '<span class="dg-logo">' + (src ? '<img src="' + src + '" alt="David Gist Media">' : "<b>DGM</b>") + '</span><small class="dg-tag">' + TAG + "</small>";
  }
  function paint(src) {
    [].forEach.call(document.querySelectorAll(".sp-brand,.dg-home"), function (a) { a.innerHTML = logo(src); });
  }
  /* takes the real logo from the homepage, once */
  function getLogo() {
    if (saved()) return;
    fetch("/index.html").then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/class="nc-logo" src="(data:image\/png;base64,[A-Za-z0-9+\/=]+)"/);
      if (!m) return;
      try { localStorage.setItem(KEY, m[1]); } catch (e) {}
      paint(m[1]);
    }).catch(function () {});
  }

  function build() {
    if (done) return;
    done = true;
    var page = location.pathname.split("/").pop().replace(".html", "");
    if (page === "podcast") page = "podcasts";
    var cats = [["nigeria","Nigeria"],["africa","Africa"],["politics","Politics"],["business","Business"],["markets","Markets"],["health","Health"],["opinion","Opinion"],["entertainment","Entertainment"],["technology","Technology"],["science","Science"],["climate","Climate"],["education","Education"],["fashion","Fashion"],["travel","Travel"],["europe","Europe"],["world","World"],["local","Local News"]];
    var media = [["podcasts","Podcasts"],["live","Live"],["live-audio","Live Audio"],["videos","Videos"]];
    var links = [["index.html","Home"]]
      .concat(cats.map(function (c) { return ["index.html#" + c[0], c[1]]; }))
      .concat(media.map(function (m) { return [m[0] + ".html", m[1], m[0] === page]; }));
    function a(l) { return '<a href="' + l[0] + '"' + (l[2] ? ' class="on"' : "") + ">" + l[1] + "</a>"; }

    var nav = document.querySelector(".sp-nav .hd-in");
    var bar = document.querySelector(".sp-nav"), top = document.querySelector(".sp-top"), search = document.getElementById("search-bar");
    if (top && bar) top.parentNode.insertBefore(bar, top.nextSibling);
    if (bar && search) bar.parentNode.insertBefore(search, bar.nextSibling);
    if (nav) {
      nav.innerHTML = links.map(a).join("");
      var on = nav.querySelector(".on");
      if (on) nav.scrollLeft = on.offsetLeft - 40;
    }

    var drawer = document.querySelector("#drawer .hd-in");
    if (drawer) {
      drawer.innerHTML = '<div class="dg-top"><button type="button" class="dg-x" aria-label="Close menu">&times;</button><span class="dg-home"></span></div>' +
        links.concat([["about.html","About"],["contact.html","Contact"],["editorial-policy.html","Editorial Policy"],["privacy-policy.html","Privacy"],["terms.html","Terms"],["profile.html","Sign in / Account"],["staff.html","Staff login"],["admin.html","Admin login"]]).map(a).join("");
      drawer.querySelector(".dg-x").addEventListener("click", function () {
        document.getElementById("drawer").hidden = true;
        document.getElementById("menu-btn").setAttribute("aria-expanded", "false");
      });
    }
    paint(saved());
    document.documentElement.classList.add("dg-ready");
    getLogo();
  }
  /* swap the header as soon as it has been read, without waiting for the rest of the page */
  var done = false;
  function ready() { var n = document.querySelector(".sp-nav"); return n && n.nextElementSibling; }
  if (document.readyState !== "loading" || ready()) build();
  else {
    var watch = new MutationObserver(function () { if (ready()) { watch.disconnect(); build(); } });
    watch.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", function () { watch.disconnect(); build(); });
  }
  window.addEventListener("load", function () { paint(saved()); });
})();
