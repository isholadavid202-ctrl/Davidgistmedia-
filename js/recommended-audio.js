/* David Gist Media - "Recommended audio" swipe carousel (BBC style)
   Upload as js/recommended-audio.js
   Uses: table "podcasts" (id,title,cover_url,duration,plays,published_at) and settings.live_audio_url */
(function () {
  var root = document.getElementById("recommended-audio");
  if (!root) return;

  var LIMIT = 12;
  var TITLE = "Recommended audio";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtDur(v) {
    if (!v) return "";
    if (typeof v === "string" && /[a-z:]/i.test(v)) return v;
    var s = Number(v);
    if (!isFinite(s) || s <= 0) return "";
    var m = Math.max(1, Math.round(s / 60));
    return m >= 60 ? Math.floor(m / 60) + " hr " + (m % 60) + " mins" : m + " mins";
  }

  /* ---------- styles (use the page's own colours, so night mode works) ---------- */
  var css = document.createElement("style");
  css.textContent =
    "#recommended-audio{margin:30px 0 10px}" +
    ".ra-head{border-top:3px solid var(--ink);padding-top:14px;margin-bottom:16px}" +
    ".ra-head a{display:inline-flex;align-items:center;gap:6px;font-size:1.05rem;font-weight:900;letter-spacing:.04em;text-transform:uppercase;color:var(--ink)}" +
    ".ra-head svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}" +
    ".ra-row{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:6px}" +
    ".ra-row::-webkit-scrollbar{display:none}" +
    ".ra-card{flex:0 0 min(72%,290px);scroll-snap-align:start;display:flex;flex-direction:column}" +
    ".ra-img{position:relative;display:block;aspect-ratio:1/1;background:var(--card);overflow:hidden}" +
    ".ra-img img{width:100%;height:100%;object-fit:cover;display:block}" +
    ".ra-img.ra-dg{background:#161617;display:grid;place-items:center;color:#fff;font:700 3rem Georgia,serif}" +
    ".ra-ico{position:absolute;left:0;bottom:0;width:48px;height:48px;background:#fff;display:grid;place-items:center}" +
    ".ra-ico svg{width:24px;height:24px;fill:none;stroke:#111;stroke-width:2;stroke-linecap:round}" +
    ".ra-show{display:block;margin-top:10px;font-size:1rem;color:var(--muted)}" +
    ".ra-show.live{color:var(--dg-accent);font-weight:800;text-transform:uppercase;font-size:.85rem;letter-spacing:.06em}" +
    ".ra-t{margin-top:4px;font-size:1.25rem;line-height:1.28;font-weight:500;color:var(--ink);min-height:3.84em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}" +
    ".ra-card:hover .ra-t{text-decoration:underline}" +
    ".ra-foot{display:flex;align-items:center;gap:14px;margin-top:22px;color:var(--muted);font-size:1.05rem}" +
    ".ra-save{display:inline-flex;align-items:center;gap:10px;border:0;background:none;padding:0;color:var(--ink);font:700 1.05rem var(--font);cursor:pointer}" +
    ".ra-save i{width:44px;height:44px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center}" +
    ".ra-save svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}" +
    ".ra-save.on svg{fill:currentColor}" +
    "@media(min-width:900px){.ra-card{flex-basis:260px}}";
  document.head.appendChild(css);

  /* ---------- saved episodes (kept on this device) ---------- */
  var KEY = "dg_saved_audio";
  function saved() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function toggleSave(id) {
    var s = saved(), i = s.indexOf(id);
    if (i > -1) s.splice(i, 1); else s.push(id);
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    return i === -1;
  }

  var WAVE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6M9 6v12M13 4v16M17 8v8M21 10v4"/></svg>';
  var MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
  var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

  function liveCard() {
    return '<div class="ra-card"><a class="ra-img ra-dg" href="live-audio.html">DG<span class="ra-ico">' + WAVE + '</span></a>' +
      '<span class="ra-show live">Live now</span>' +
      '<a href="live-audio.html"><span class="ra-t">David Gist Media Live Audio</span></a>' +
      '<div class="ra-foot"><span>Listen live</span></div></div>';
  }

  function card(p) {
    var link = "podcast.html?id=" + encodeURIComponent(p.id);
    var id = String(p.id), on = saved().indexOf(id) > -1;
    var dur = fmtDur(p.duration);
    return '<div class="ra-card">' +
      '<a class="ra-img" href="' + link + '">' + (p.cover_url ? '<img src="' + esc(p.cover_url) + '" alt="" loading="lazy" decoding="async">' : "") +
      '<span class="ra-ico">' + WAVE + '</span></a>' +
      '<span class="ra-show">Podcast</span>' +
      '<a href="' + link + '"><span class="ra-t">' + esc(p.title) + '</span></a>' +
      '<div class="ra-foot"><button type="button" class="ra-save' + (on ? " on" : "") + '" data-id="' + esc(id) + '"><i>' + MARK + '</i><span>' + (on ? "Saved" : "Save") + '</span></button>' +
      (dur ? '<span>' + esc(dur) + '</span>' : "") + '</div></div>';
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest(".ra-save");
    if (!b) return;
    var on = toggleSave(b.getAttribute("data-id"));
    b.classList.toggle("on", on);
    b.querySelector("span").textContent = on ? "Saved" : "Save";
  });

  async function load() {
    var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
    if (!sb) return;
    var rows = [], liveOn = false;
    try {
      var r = await sb.from("podcasts").select("id,title,cover_url,duration,plays,published_at")
        .order("published_at", { ascending: false }).limit(LIMIT);
      if (!r.error && r.data) rows = r.data.filter(function (p) { return p && p.id && p.title; });
    } catch (e) {}
    try {
      var s = await sb.from("settings").select("value").eq("key", "live_audio_url").maybeSingle();
      liveOn = !!(s && s.data && s.data.value && String(s.data.value).trim());
    } catch (e) {}
    if (!rows.length && !liveOn) return;
    root.innerHTML = '<div class="ra-head"><a href="podcasts.html">' + esc(TITLE) + CHEV + '</a></div>' +
      '<div class="ra-row">' + (liveOn ? liveCard() : "") + rows.map(card).join("") + '</div>';
  }
  load();
})();
