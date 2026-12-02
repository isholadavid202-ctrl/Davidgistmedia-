/* Shared header behaviour: menu, search, night mode, date, account name, footer links */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  $("menu-btn").addEventListener("click", function () { var d = $("drawer"); d.hidden = !d.hidden; this.setAttribute("aria-expanded", String(!d.hidden)); });
  $("search-btn").addEventListener("click", function () { var b = $("search-bar"); b.hidden = !b.hidden; this.setAttribute("aria-expanded", String(!b.hidden)); if (!b.hidden) $("search-input").focus(); });
  $("search-form").addEventListener("submit", function (e) { e.preventDefault(); var q = $("search-input").value.trim(); if (q) location.href = "index.html?q=" + encodeURIComponent(q); });
  var today = $("today");
  if (today) today.textContent = new Date().toLocaleDateString("en-NG", window.innerWidth < 600 ? { weekday: "short", day: "numeric", month: "short", year: "numeric" } : { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  var icon = $("theme-icon");
  var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function applyTheme(dark) { document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"); document.body.classList.toggle("dark-mode", dark); if (icon) icon.innerHTML = dark ? SUN : MOON; }
  var saved = null; try { saved = localStorage.getItem("dg_theme") || localStorage.getItem("theme"); } catch (e) {}
  applyTheme(saved === "dark");
  $("theme-toggle-btn").addEventListener("click", function () {
    var dark = document.documentElement.getAttribute("data-theme") !== "dark"; applyTheme(dark);
    try { localStorage.setItem("dg_theme", dark ? "dark" : "light"); localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });
  async function account() {
    var btn = $("top-account-link"); if (!btn || typeof supabaseClient === "undefined") return;
    try {
      var r = await supabaseClient.auth.getUser(), user = r.data && r.data.user;
      if (!user) { btn.textContent = "Sign in"; btn.href = "profile.html"; return; }
      var p = await supabaseClient.from("profiles").select("full_name, avatar_url").eq("id", user.id).single(), prof = p.data || {};
      var name = prof.full_name || (user.user_metadata && user.user_metadata.full_name) || "My account";
      btn.innerHTML = (prof.avatar_url ? '<img src="' + esc(prof.avatar_url) + '" alt="" style="width:18px;height:18px;border-radius:50%;object-fit:cover;border:1px solid #e8344c">' : "") + "<span>" + esc(name) + "</span>";
    } catch (e) {}
  }
  account();
  /* footer: "Sport" goes to its own site and "Yorùbá" is added next to it */
  function txt(a) { return (a.textContent || "").replace(/\s+/g, " ").trim().toLowerCase(); }
  function links() { return [].slice.call(document.querySelectorAll("#site-footer a, footer a")); }
  function find(l, n) { return l.filter(function (a) { return n.indexOf(txt(a)) > -1; })[0]; }
  function nodeOf(a) { return a.parentNode && a.parentNode.tagName === "LI" ? a.parentNode : a; }
  function addAfter(node, href, label, mark) {
    var c = node.cloneNode(true), a = c.tagName === "A" ? c : c.querySelector("a");
    a.setAttribute("href", href); a.setAttribute("data-dg", mark); a.textContent = label; node.parentNode.insertBefore(c, node.nextSibling); return c;
  }
  function footer() {
    var l = links(); if (!l.length) return false;
    if (l.some(function (a) { return a.getAttribute("data-dg") === "yoruba"; })) return true;
    var s = find(l, ["sport", "sports"]), node;
    if (s) { s.setAttribute("href", "sport.html"); node = nodeOf(s); }
    else { var n = find(l, ["business", "entertainment", "live audio"]); if (!n) return false; node = addAfter(nodeOf(n), "sport.html", "Sport", "sport"); }
    addAfter(node, "yoruba.html", "Yorùbá", "yoruba"); return true;
  }
  var tries = 0; (function loop() { if (footer() || ++tries > 40) return; setTimeout(loop, 250); })();
  if ("serviceWorker" in navigator) window.addEventListener("load", function () { navigator.serviceWorker.register("/service-worker.js"); });
})();
