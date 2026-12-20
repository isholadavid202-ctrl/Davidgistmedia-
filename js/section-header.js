/* David Gist Media - makes the top of the Sport and Yoruba pages look exactly like the homepage:
   a light header (menu, search, name, moon button) and the signed-in name in the grey date bar.
   Load it in the <head>, right under the site-themes.js line, on sport.html, yoruba.html,
   sport-article.html and yoruba-article.html. */
(function () {
  "use strict";

  /* ---------- the look (added at once, so the page never flashes dark) ---------- */
  var css =
    "html .sp-top{background:var(--bg);color:var(--ink);border-bottom:1px solid var(--line)}" +
    "html .sp-brand{color:var(--ink)}" +
    "html .sp-btn{border-color:var(--line);color:var(--ink)}" +
    "html #menu-btn,html #search-btn{color:var(--ink)}" +
    "html .sp-account{color:var(--ink);font-weight:700}" +
    "@media(min-width:900px){html .sp-top{border-bottom:0}}";
  var st = document.createElement("style");
  st.id = "dgs-head";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  /* ---------- the signed-in name on the right of the grey bar (same as the homepage) ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn();
  }
  var yo = String(document.documentElement.lang || "").toLowerCase().indexOf("yo") === 0;

  ready(function () {
    var a = document.getElementById("main-site-link") || document.getElementById("top-account-link");
    if (!a) return;
    a.id = "top-account-link";
    a.href = "profile.html";
    a.textContent = yo ? "Wọlé" : "Sign in";

    function draw(name, avatar) {
      a.innerHTML = (avatar && /^https:\/\//i.test(avatar)
        ? '<img src="' + esc(avatar) + '" alt="" style="width:18px;height:18px;border-radius:50%;object-fit:cover;border:1px solid #e8344c">'
        : "") + "<span>" + esc(name) + "</span>";
    }

    var tries = 0;
    (function wait() {
      var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
      if (!sb) { if (++tries < 50) setTimeout(wait, 200); return; }
      sb.auth.getUser().then(function (r) {
        var user = r && r.data && r.data.user;
        if (!user) return;
        var meta = user.user_metadata || {};
        var name = meta.full_name || meta.name || (yo ? "Àkọọ́lẹ̀ mi" : "My account");
        draw(name, "");
        sb.from("profiles").select("full_name, avatar_url").eq("id", user.id).maybeSingle().then(function (p) {
          if (p && p.data) draw(p.data.full_name || name, p.data.avatar_url);
        }, function () {});
      }, function () {});
    })();
  });
})();
