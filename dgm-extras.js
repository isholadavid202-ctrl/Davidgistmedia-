/* =====================================================
   David Gist Media - extras (CNN-style)
   Adds: dropdown sub-menus, Weather strip, Features block,
         Newsletter box, and "Weather / Features / Games" menu links.
   Put this file in the js/ folder.
   FIXED: the Weather strip now sits UNDER the top story, not above it.
   ===================================================== */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var main = document.querySelector("main");
  var nav = $("sp-nav");
  if (!main || !nav) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function isDesk() { return !!(window.matchMedia && window.matchMedia("(min-width:900px)").matches); }

  /* ---------- Edit these lists to change the content ---------- */

  /* Sub-menus: menu key -> list of topics (each opens a search for that word) */
  var SUB = {
    nigeria: ["Lagos", "Abuja", "Ibadan", "Port Harcourt", "Kano"],
    africa: ["West Africa", "East Africa", "Southern Africa", "North Africa"],
    politics: ["Elections", "National Assembly", "Governors", "Presidency"],
    entertainment: ["Music", "Nollywood", "Movies", "Celebrity"],
    business: ["Markets", "Economy", "Banking", "Startups"],
    technology: ["AI", "Mobile", "Startups", "Gadgets"],
    health: ["Fitness", "Food", "Mental health", "Sleep"],
    science: ["Space", "Climate", "Environment"],
    world: ["Americas", "Asia", "Europe", "Middle East"]
  };

  /* Features: [title, short line, link] */
  var FEATURES = [
    ["Inside Nigeria", "Stories from every corner of the country", "index.html?q=Nigeria"],
    ["Naija Heroes", "People making a difference", "index.html?q=hero"],
    ["Business Watch", "Markets, money and jobs", "#business"],
    ["Entertainment Spotlight", "Music, Nollywood and celebrities", "#entertainment"],
    ["Yorùbá Corner", "News in Yorùbá", "yoruba.html"],
    ["Sport Desk", "Scores, transfers and reports", "sport.html"]
  ];

  /* Weather cities: [name, latitude, longitude] */
  var CITIES = [
    ["Lagos", 6.5244, 3.3792], ["Abuja", 9.0765, 7.3986], ["Ibadan", 7.3775, 3.9470],
    ["Port Harcourt", 4.8156, 7.0498], ["Kano", 12.0022, 8.5919]
  ];

  /* ---------- Styles ---------- */
  var st = document.createElement("style");
  st.textContent = `
.dgm-box{margin:0 0 30px;scroll-margin-top:70px}
.dgm-wx{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}
.dgm-wx::-webkit-scrollbar{display:none}
.dgm-wx .c{flex:1 0 132px;background:var(--card);border-top:2px solid var(--dg-accent);border-radius:4px;padding:10px 12px}
.dgm-wx .n{font-size:.82rem;font-weight:700}
.dgm-wx .tm{font-size:1.6rem;font-weight:800;line-height:1.1;margin-top:4px}
.dgm-wx .d{font-size:.78rem;color:var(--muted);margin-top:3px}
.dgm-wx .d i{margin-right:6px}
.dgm-feat{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}
.dgm-feat a{display:block;background:var(--card);border-top:3px solid var(--dg-accent);border-radius:4px;padding:14px 14px 16px}
.dgm-feat b{display:block;font-size:1rem;line-height:1.2}
.dgm-feat span{display:block;margin-top:5px;font-size:.82rem;color:var(--muted);line-height:1.35}
.dgm-feat a:hover b{text-decoration:underline}
.dgm-nl{background:#111;color:#fff;border-radius:6px;padding:26px 20px;margin-top:40px}
.dgm-nl h2{font-size:1.4rem;font-weight:800}
.dgm-nl p{margin:8px 0 16px;color:#cfcfcf;font-size:.95rem;line-height:1.4}
.dgm-nl form{display:flex;gap:8px;flex-wrap:wrap}
.dgm-nl input{flex:1 1 220px;min-width:0;padding:12px 14px;border:0;border-radius:4px;font-size:1rem;font-family:inherit}
.dgm-nl button{padding:12px 20px;border:0;border-radius:4px;background:#c8102e;color:#fff;font-weight:800;font-size:.95rem;cursor:pointer;font-family:inherit}
.dgm-nl .msg{flex-basis:100%;font-size:.88rem;margin-top:2px;min-height:1.2em}
#dgm-sub{position:fixed;z-index:60;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-top:2px solid var(--dg-accent);box-shadow:0 10px 26px rgba(0,0,0,.18);min-width:210px;padding:8px 0}
#dgm-sub[hidden]{display:none}
#dgm-sub a{display:block;padding:9px 18px;font-size:.92rem;font-weight:500;white-space:nowrap}
#dgm-sub a:hover{background:var(--card);text-decoration:underline}
#dgm-sub .all{font-weight:800;border-bottom:1px solid var(--line);margin-bottom:4px}
@media(max-width:899px){
  .dgm-box{margin:26px -14px 0;padding:18px 14px 0;border-top:8px solid var(--card)}
}
@media(min-width:900px){
  .dgm-feat{grid-template-columns:repeat(6,minmax(0,1fr))}
  .dgm-wx .c{flex:1 1 0}
  .dgm-nl{padding:34px 40px;display:flex;align-items:center;justify-content:space-between;gap:30px}
  .dgm-nl .tx{flex:1}
  .dgm-nl form{flex:1;flex-wrap:nowrap}
  .dgm-nl .msg{position:absolute}
}`;
  document.head.appendChild(st);

  /* ---------- Weather strip ---------- */
  var wx = document.createElement("section");
  wx.id = "dgm-weather";
  wx.className = "dgm-box";
  wx.innerHTML = '<div class="head"><h2>Weather</h2></div><div class="dgm-wx" id="dgm-wx-row"><div class="sp-empty" style="padding:14px 0;text-align:left">Loading weather&hellip;</div></div>';
  /* FIXED: put Weather just under the top story, not above it */
  var hs = $("hero-section");
  if (hs && hs.parentNode) hs.parentNode.insertBefore(wx, hs.nextSibling);
  else main.appendChild(wx);

  function wxInfo(code) {
    if (code === 0) return ["Clear sky", "fa-sun"];
    if (code <= 2) return ["Partly cloudy", "fa-cloud-sun"];
    if (code === 3) return ["Cloudy", "fa-cloud"];
    if (code === 45 || code === 48) return ["Fog", "fa-smog"];
    if (code >= 51 && code <= 57) return ["Drizzle", "fa-cloud-rain"];
    if (code >= 61 && code <= 67) return ["Rain", "fa-cloud-showers-heavy"];
    if (code >= 80 && code <= 82) return ["Showers", "fa-cloud-showers-heavy"];
    if (code >= 95) return ["Thunderstorm", "fa-bolt"];
    return ["Fair", "fa-cloud-sun"];
  }
  function loadWeather() {
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + CITIES.map(function (c) { return c[1]; }).join(",") +
      "&longitude=" + CITIES.map(function (c) { return c[2]; }).join(",") +
      "&current=temperature_2m,weather_code&timezone=Africa%2FLagos";
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      var list = Array.isArray(d) ? d : [d];
      $("dgm-wx-row").innerHTML = list.map(function (x, i) {
        var cur = x.current || {}, info = wxInfo(cur.weather_code);
        return '<div class="c"><div class="n">' + esc(CITIES[i][0]) + '</div><div class="tm">' +
          Math.round(cur.temperature_2m) + '&deg;C</div><div class="d"><i class="fa-solid ' + info[1] + '"></i>' + info[0] + '</div></div>';
      }).join("");
    }).catch(function () { wx.setAttribute("data-off", "1"); wx.hidden = true; });
  }
  loadWeather();
  setInterval(loadWeather, 30 * 60 * 1000);

  /* ---------- Features block ---------- */
  var ft = document.createElement("section");
  ft.id = "dgm-features";
  ft.className = "dgm-box";
  ft.style.marginTop = "40px";
  ft.innerHTML = '<div class="head"><h2>Features</h2></div><div class="dgm-feat">' + FEATURES.map(function (f) {
    return '<a href="' + esc(f[2]) + '"><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></a>';
  }).join("") + '</div>';
  var vh = $("video-home");
  if (vh) main.insertBefore(ft, vh); else main.appendChild(ft);

  /* ---------- Newsletter box ---------- */
  var nl = document.createElement("section");
  nl.id = "dgm-news";
  nl.className = "dgm-nl";
  nl.innerHTML = '<div class="tx"><h2>The day\'s top stories, in your inbox</h2><p>One short email with the biggest Nigerian and world headlines. It is free to join.</p></div>' +
    '<form id="dgm-nl-form" novalidate><input type="email" id="dgm-nl-email" placeholder="Your email address" aria-label="Email address" autocomplete="email">' +
    '<button type="submit">Subscribe</button><div class="msg" id="dgm-nl-msg" role="status"></div></form>';
  main.appendChild(nl);

  $("dgm-nl-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = $("dgm-nl-msg"), email = $("dgm-nl-email").value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.style.color = "#ff8a8a"; msg.textContent = "Enter a valid email address."; return; }
    var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
    if (!sb) { msg.style.color = "#ff8a8a"; msg.textContent = "Subscriptions are unavailable right now. Please try again later."; return; }
    msg.style.color = "#cfcfcf"; msg.textContent = "Subscribing...";
    sb.from("newsletter_subscribers").insert({ email: email }).then(function (r) {
      if (r.error && r.error.code === "23505") { msg.style.color = "#9be7b3"; msg.textContent = "You're already subscribed."; return; }
      if (r.error) { msg.style.color = "#ff8a8a"; msg.textContent = "We couldn't subscribe you. Please try again."; return; }
      msg.style.color = "#9be7b3"; msg.textContent = "You're subscribed. Thank you.";
      $("dgm-nl-email").value = "";
    });
  });

  /* ---------- Menu: extra links + dropdown sub-menus ---------- */
  var panel = document.createElement("div");
  panel.id = "dgm-sub";
  panel.hidden = true;
  document.body.appendChild(panel);
  var hideT = null;
  function hidePanel() { panel.hidden = true; }

  function openPanel(a, key) {
    var label = a.textContent.trim();
    panel.innerHTML = '<a class="all" href="#' + esc(key) + '">All ' + esc(label) + ' &rsaquo;</a>' + SUB[key].map(function (t) {
      return '<a href="index.html?q=' + encodeURIComponent(t) + '">' + esc(t) + '</a>';
    }).join("");
    var r = a.getBoundingClientRect();
    panel.style.top = r.bottom + "px";
    panel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 230)) + "px";
    panel.hidden = false;
  }
  nav.addEventListener("mouseover", function (e) {
    if (!isDesk()) return;
    var a = e.target.closest("a[data-k]");
    if (!a) return;
    clearTimeout(hideT);
    var k = a.getAttribute("data-k");
    if (SUB[k]) openPanel(a, k); else hidePanel();
  });
  nav.addEventListener("mouseleave", function () { hideT = setTimeout(hidePanel, 250); });
  panel.addEventListener("mouseenter", function () { clearTimeout(hideT); });
  panel.addEventListener("mouseleave", function () { hideT = setTimeout(hidePanel, 250); });
  panel.addEventListener("click", hidePanel);
  window.addEventListener("scroll", hidePanel, { passive: true });

  nav.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-go]");
    if (!a) return;
    e.preventDefault();
    var id = a.getAttribute("data-go"), el = $(id);
    if (el && !el.hidden) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else location.href = "index.html?go=" + id;
  });

  function onHome() {
    var on = nav.querySelector("a.on");
    var q = $("search-input");
    return !!on && on.getAttribute("data-k") === "home" && !(q && q.value.trim());
  }
  function enhance() {
    if (!nav.querySelector("[data-dgm]")) {
      nav.insertAdjacentHTML("beforeend",
        '<a href="index.html?go=dgm-weather" data-dgm="1" data-go="dgm-weather">Weather</a>' +
        '<a href="index.html?go=dgm-features" data-dgm="1" data-go="dgm-features">Features</a>' +
        '<a href="games.html" data-dgm="1">Games</a>');
    }
    var home = onHome();
    wx.hidden = !home || wx.getAttribute("data-off") === "1";
    ft.hidden = !home;
    nl.hidden = !home;
  }

  /* the main script rebuilds the menu every time the page changes, so watch it */
  var busy = false;
  var obs = new MutationObserver(function () {
    if (busy) return;
    busy = true;
    enhance();
    setTimeout(function () { busy = false; }, 0);
  });
  obs.observe(nav, { childList: true });
  enhance();

  /* arriving from another page with ?go=dgm-weather */
  var go = new URLSearchParams(location.search).get("go");
  if (go) setTimeout(function () {
    var el = $(go);
    if (el && !el.hidden) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1400);
})();
