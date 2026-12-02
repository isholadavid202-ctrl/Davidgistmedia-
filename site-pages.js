/* Behaviour for live.html, live-audio.html and videos.html (body has data-page="live" | "audio" | "videos") */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var page = document.body.getAttribute("data-page");
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function ago(d) {
    var t = new Date(d); if (isNaN(t.getTime())) return "";
    var m = Math.floor((Date.now() - t.getTime()) / 60000);
    if (m < 1) return "Just now"; if (m < 60) return m + (m === 1 ? " min" : " mins") + " ago";
    var h = Math.floor(m / 60); if (h < 24) return h + (h === 1 ? " hr" : " hrs") + " ago";
    var d2 = Math.floor(h / 24); if (d2 < 7) return d2 + (d2 === 1 ? " day" : " days") + " ago";
    return t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" });
  }
  function ytId(u) {
    try {
      var x = new URL(u), id = "";
      if (x.hostname.indexOf("youtu.be") > -1) id = x.pathname.slice(1);
      else if (x.hostname.indexOf("youtube.com") > -1) { id = x.searchParams.get("v") || ""; var m = x.pathname.match(/\/(live|embed|shorts)\/([\w-]+)/); if (!id && m) id = m[2]; }
      return /^[\w-]{6,20}$/.test(id) ? id : "";
    } catch (e) { return ""; }
  }
  async function setting(k) {
    try { var r = await supabaseClient.from("settings").select("value").eq("key", k).maybeSingle(); return r && r.data && r.data.value ? String(r.data.value).trim() : ""; } catch (e) { return ""; }
  }
  function share(title, btn) {
    return async function () {
      try {
        if (navigator.share) { await navigator.share({ title: title, url: location.href }); return; }
        await navigator.clipboard.writeText(location.href);
        if (btn) { var o = btn.textContent; btn.textContent = "Link copied"; setTimeout(function () { btn.textContent = o; }, 2000); }
      } catch (e) {}
    };
  }
  var PLAY = '<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>', PAUSE = '<svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  var VID = '<span class="tl-vb" aria-hidden="true"></span>';
  var CATS = { nigeria: "Nigeria", africa: "Africa", politics: "Politics", entertainment: "Entertainment", sports: "Sport", yoruba: "Yorùbá", business: "Business", technology: "Technology", science: "Science", education: "Education", fashion: "Fashion", europe: "Europe", world: "World", local: "Local News" };

  /* ================= LIVE (video) ================= */
  if (page === "live") (async function () {
    var first = $("tl-live"), key = "";
    function entry(s) {
      var on = s.on, media;
      if (on && s.yt) media = '<button type="button" class="tl-media tl-thumb" data-yt="' + s.yt + '" aria-label="Play the live broadcast" style="background-image:url(\'https://i.ytimg.com/vi/' + s.yt + '/hqdefault.jpg\')"><span class="tl-bplay"></span></button>';
      else if (on) media = '<div class="tl-media"><video controls playsinline preload="metadata" src="' + esc(s.file) + '"></video></div>';
      else media = '<div class="tl-media tl-off"><img src="/icon-192.png" alt=""><b>We are off air right now</b><span>Catch up on our latest videos or listen to our podcasts while you wait.</span></div>';
      return '<span class="tl-dot' + (on ? " live" : "") + '"></span><div class="tl-kick">' + (on ? '<span class="tl-live">LIVE</span>' : '<span class="tl-live off">OFF AIR</span>') + '<span>' + esc(s.cat) + '</span></div>' +
        '<h1 class="tl-h big">' + esc(s.headline) + '</h1><p class="tl-p">' + esc(s.summary) + '</p><div class="tl-acts">' +
        (on ? '<button type="button" class="tl-btn" id="watch">Watch live now</button>' : '<a class="tl-btn" href="videos.html">Watch latest videos</a><a class="tl-btn" href="podcasts.html">Listen to podcasts</a>') +
        '<button type="button" class="tl-btn o" id="share">Share</button></div>' + media;
    }
    function wire() {
      var t = first.querySelector(".tl-thumb");
      function go() { if (!t) return; var f = document.createElement("iframe"); f.src = "https://www.youtube-nocookie.com/embed/" + t.getAttribute("data-yt") + "?autoplay=1&playsinline=1&rel=0"; f.title = "Davidgistmedia live broadcast"; f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen"); f.setAttribute("allowfullscreen", ""); var box = document.createElement("div"); box.className = "tl-media"; box.appendChild(f); t.parentNode.replaceChild(box, t); }
      if (t) t.addEventListener("click", go); var w = $("watch"); if (w) w.addEventListener("click", function () { if (t) go(); else { var v = first.querySelector("video"); if (v) v.play(); } });
      var sh = $("share"); if (sh) sh.addEventListener("click", share("Davidgistmedia Live", sh));
    }
    async function refresh() {
      var v = await setting("live_stream_url"), s = { on: false, cat: "Davidgistmedia Live", headline: "No live broadcast right now", summary: "We are not live at the moment. Our team will be back with the next live coverage soon. Meanwhile, catch up on the latest videos and stories." };
      var yt = v ? ytId(v) : "", file = v && /^https:\/\/\S+\.(mp4|webm|mov|m4v)(\?\S*)?$/i.test(v) ? v : "";
      if (yt || file) { var x = await Promise.all([setting("live_headline"), setting("live_category"), setting("live_summary")]); s = { on: true, yt: yt, file: file, cat: x[1] || "Live", headline: x[0] || "Davidgistmedia Live", summary: x[2] || "We are live right now. Watch the broadcast as it happens and follow the latest updates below." }; }
      var k = JSON.stringify(s); if (k === key) return; key = k; first.innerHTML = entry(s); wire();
    }
    async function stories() {
      var cols = "id,slug,title,excerpt,image_url,category,published_at,video_url", r = await supabaseClient.from("articles").select(cols).order("published_at", { ascending: false }).limit(12);
      if (r.error) r = await supabaseClient.from("articles").select("id,slug,title,excerpt,image_url,category,published_at").order("published_at", { ascending: false }).limit(12);
      var list = (r.data || []).filter(function (a) { return a && a.slug && a.title; });
      first.insertAdjacentHTML("afterend", list.map(function (a) {
        var link = "article.html?slug=" + encodeURIComponent(a.slug), vid = a.video_url && String(a.video_url).trim();
        return '<li class="tl-i"><span class="tl-dot"></span><div class="tl-kick"><span>' + esc(CATS[a.category] || a.category || "News") + '</span><span class="tl-time">' + ago(a.published_at) + '</span></div><h2 class="tl-h"><a href="' + link + '">' + esc(a.title) + '</a></h2>' +
          (a.excerpt ? '<p class="tl-p">' + esc(a.excerpt) + '</p>' : '') + '<a class="tl-btn" href="' + link + '">' + (vid ? "Watch the story" : "Read the story") + '</a>' +
          (a.image_url ? '<a class="tl-media" href="' + link + '" tabindex="-1"><img src="' + esc(a.image_url) + '" alt="" loading="lazy">' + (vid ? VID : "") + '</a>' : "") + '</li>';
      }).join(""));
    }
    await refresh(); stories(); setInterval(refresh, 30000);
  })();

  /* ================= LIVE AUDIO ================= */
  if (page === "audio") (async function () {
    var first = $("tl-live"), key = "";
    function parse(v) {
      var m = v.match(/^audio:\s*(https:\/\/\S+)/i); if (m) return { type: "audio", src: m[1] };
      var y = ytId(v); if (y) return { type: "yt", src: "https://www.youtube.com/embed/" + y + "?rel=0&playsinline=1" };
      var f = v.match(/<iframe[^>]+src=["'](https:\/\/[^"']+)["']/i); if (f) return { type: "frame", src: f[1] };
      return /^https:\/\//i.test(v) ? { type: "audio", src: v } : null;
    }
    function art(src) { return '<div class="tl-media tl-art"><i style="background-image:url(\'' + esc(src) + '\')"></i><img src="' + esc(src) + '" alt=""></div>'; }
    function entry(p) {
      var on = !!p, media = art("/icon-512.png"), act;
      if (on && p.type !== "audio") media = '<div class="tl-media"><iframe src="' + esc(p.src) + '" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>';
      if (on && p.type === "audio") act = '<button type="button" class="tl-btn tl-play" data-dglive aria-label="Play live audio">' + PLAY + PAUSE + '<span class="t-play">Listen live</span><span class="t-pause">Pause</span></button>';
      else if (on) act = '';
      else act = '<a class="tl-btn" href="podcasts.html">Listen to podcasts</a><a class="tl-btn" href="live.html">Watch live video</a>';
      return '<span class="tl-dot' + (on ? " live" : "") + '"></span><div class="tl-kick">' + (on ? '<span class="tl-live">LIVE</span>' : '<span class="tl-live off">OFF AIR</span>') + '<span>Audio</span></div><h1 class="tl-h big">Davidgistmedia Live Audio</h1>' +
        '<p class="tl-p">' + (on ? "We are live now. Press play to listen to the Davidgistmedia broadcast as it happens." : "There is no live audio right now. Check back soon, or listen to our latest podcast episodes below.") + '</p><div class="tl-acts">' + act + '<button type="button" class="tl-btn o" id="share">Share</button></div>' + media;
    }
    async function refresh() {
      var v = await setting("live_audio_url"), p = v ? parse(v) : null, k = p ? JSON.stringify(p) : ""; if (k === key && first.innerHTML) return; key = k; first.innerHTML = entry(p);
      var sh = $("share"); if (sh) sh.addEventListener("click", share("Davidgistmedia Live Audio", sh));
    }
    function audioOf(p) { var keys = ["audio_url", "audio", "audio_file", "file_url", "mp3_url", "mp3", "src", "media_url", "url"]; for (var i = 0; i < keys.length; i++) { var v = p[keys[i]]; if (typeof v === "string" && /^(https?:|data:audio)/i.test(v)) return v; } return ""; }
    async function episodes() {
      var r = await supabaseClient.from("podcasts").select("*").order("published_at", { ascending: false }).limit(12), list = r.data || [];
      first.insertAdjacentHTML("afterend", list.map(function (p) {
        var link = "podcast.html?id=" + encodeURIComponent(p.id), a = audioOf(p), sub = (p.host || "Davidgistmedia") + (p.duration ? " \u00b7 " + p.duration : "");
        return '<li class="tl-i"><span class="tl-dot"></span><div class="tl-kick"><span>Podcast</span><span class="tl-time">' + ago(p.published_at) + (p.duration ? " \u00b7 " + esc(p.duration) : "") + '</span></div><h2 class="tl-h"><a href="' + link + '">' + esc(p.title) + '</a></h2>' +
          (p.description ? '<p class="tl-p">' + esc(String(p.description).slice(0, 200)) + (String(p.description).length > 200 ? "\u2026" : "") + '</p>' : '') + '<div class="tl-acts">' +
          (a ? '<button type="button" class="tl-btn tl-play" data-dgplay data-id="' + esc(p.id) + '" data-src="' + esc(a) + '" data-title="' + esc(p.title) + '" data-sub="' + esc(sub) + '" data-cover="' + esc(p.cover_url || "") + '">' + PLAY + PAUSE + '<span class="t-play">Play episode</span><span class="t-pause">Pause</span></button>' : '') +
          '<a class="tl-btn o" href="' + link + '">Episode details</a></div>' + (p.cover_url ? art(p.cover_url) : "") + '</li>';
      }).join(""));
    }
    await refresh(); episodes(); setInterval(refresh, 30000);
  })();

  /* ================= VIDEOS ================= */
  if (page === "videos") (async function () {
    var root = $("vd-root");
    function first(a) { return String(a.video_url || "").split(/[\s,]+/).filter(Boolean)[0] || ""; }
    function img(a) { var y = ytId(first(a)); return a.image_url || (y ? "https://i.ytimg.com/vi/" + y + "/hqdefault.jpg" : ""); }
    function link(a) { return "article.html?slug=" + encodeURIComponent(a.slug); }
    function ph(a) { var s = img(a); return '<span class="vd-ph">' + (s ? '<img src="' + esc(s) + '" alt="" loading="lazy">' : "") + '<i class="vd-play"></i></span>'; }
    function card(a) { return '<a class="vd-card" href="' + link(a) + '">' + ph(a) + '<h3>' + esc(a.title) + '</h3>' + (a.excerpt ? '<p>' + esc(a.excerpt) + '</p>' : '') + '<small>' + esc(CATS[a.category] || a.category || "News") + '</small></a>'; }
    function small(a) { return '<a class="vd-sm" href="' + link(a) + '">' + ph(a) + '<h3>' + esc(a.title) + '</h3></a>'; }
    function row(title, list, fn, href) { return '<section class="vd-row"><div class="vd-rh"><h2>' + esc(title) + ' <span>\u203a</span></h2><div class="vd-ar"><button type="button" data-d="-1" aria-label="Previous" disabled>\u2039</button><button type="button" data-d="1" aria-label="Next">\u203a</button></div></div><div class="vd-track">' + list.map(fn).join("") + '</div></section>'; }
    var cols = "id,slug,title,excerpt,image_url,category,published_at,video_url", r = await supabaseClient.from("articles").select(cols).order("published_at", { ascending: false }).limit(150);
    if (r.error) { root.innerHTML = '<div class="vd-msg">Couldn\u2019t load videos right now. Please try again.</div>'; return; }
    var all = (r.data || []).filter(function (a) { return a && a.slug && a.title && first(a); });
    if (!all.length) { root.innerHTML = '<div class="vd-msg">No videos yet. Check back soon.</div>'; return; }
    var hero = all[0], rest = all.slice(1), html = '';
    html += '<article class="vd-hero"><a href="' + link(hero) + '">' + ph(hero) + '</a><div class="vd-hb"><time>' + ago(hero.published_at) + '</time><h1><a href="' + link(hero) + '">' + esc(hero.title) + '</a></h1>' + (hero.excerpt ? '<p>' + esc(hero.excerpt) + '</p>' : '') + '<a class="vd-btn" href="' + link(hero) + '">Watch now</a><div class="vd-pills"><a class="vd-pill" href="#cat-' + esc(hero.category) + '">' + esc(CATS[hero.category] || hero.category || "News") + '</a><a class="vd-pill" href="live.html">Live</a></div><button type="button" class="vd-share" id="vd-share">Share \u2197</button></div></article>';
    if (rest.length) html += row("Explore more", rest.slice(0, 8), small);
    if (rest.length > 8) html += row("In case you missed it", rest.slice(8, 18), card);
    var seen = {}, groups = [];
    Object.keys(CATS).forEach(function (k) { var l = all.filter(function (a) { return a.category === k; }); if (l.length >= 2 && !seen[k]) { seen[k] = 1; groups.push([k, l]); } });
    groups.forEach(function (g, i) { html += '<div id="cat-' + g[0] + '"></div>' + row(CATS[g[0]], g[1].slice(0, 10), card); if (i === 1) html += '<div class="vd-ad">ADVERTISEMENT</div>'; });
    root.innerHTML = html;
    [].forEach.call(root.querySelectorAll(".vd-row"), function (rw) {
      var tr = rw.querySelector(".vd-track"), b = rw.querySelectorAll(".vd-ar button");
      function sync() { b[0].disabled = tr.scrollLeft < 8; b[1].disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 8; }
      [].forEach.call(b, function (x) { x.addEventListener("click", function () { tr.scrollBy({ left: +x.getAttribute("data-d") * tr.clientWidth * .85, behavior: "smooth" }); }); });
      tr.addEventListener("scroll", sync, { passive: true }); sync();
    });
    var sh = $("vd-share"); if (sh) sh.addEventListener("click", share(hero.title));
  })();
})();
