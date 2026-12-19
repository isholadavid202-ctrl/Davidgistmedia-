/* David Gist Media - story page (CNN-style, compact on phones, two columns on computers).
   Self-contained: it carries its own styles, so it looks right even if no Site Builder theme was saved. */
(function () {
  "use strict";

  var sb = typeof supabaseClient !== "undefined" ? supabaseClient : null;
  var root = document.getElementById("article-root");
  if (!root) return;

  var SITE = window.DGA_SITE || "home";
  var PAGE = SITE === "sport" ? "sport-article.html" : SITE === "yoruba" ? "yoruba-article.html" : "article.html";
  var HOME = SITE === "sport" ? "sport.html" : SITE === "yoruba" ? "yoruba.html" : "index.html";
  var AUTHOR_PAGE = "author.html";

  /* ADS inside the story: put your AdSense "ad unit" number between the quotes to turn them on. */
  var AD_CLIENT = "ca-pub-3106219138870596";
  var AD_SLOT = "";

  var LABEL = {
    nigeria: "Nigeria", africa: "Africa", politics: "Politics", business: "Business", markets: "Markets",
    health: "Health", opinion: "Opinion", entertainment: "Entertainment", sports: "Sport", yoruba: "Yorùbá",
    technology: "Technology", science: "Science", climate: "Climate", education: "Education", fashion: "Fashion",
    travel: "Travel", europe: "Europe", world: "World", local: "Local News"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function isHttps(u) { return /^https:\/\//i.test(String(u || "")); }
  function optImg(u, w) {
    try {
      if (u.indexOf("supabase.co") > -1) return u + (u.indexOf("?") > -1 ? "&" : "?") + "width=" + w + "&quality=80";
      if (u.indexOf("unsplash.com") > -1) return u.split("?")[0] + "?w=" + w + "&q=80&auto=format&fit=crop";
    } catch (e) {}
    return u;
  }
  function youtubeId(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  function when(d) {
    try {
      var t = new Date(d);
      if (isNaN(t.getTime())) return "";
      var day = t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" });
      var time = t.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Lagos" }).replace(/am|pm/i, function (m) { return m.toUpperCase(); });
      return day + ", " + time;
    } catch (e) { return ""; }
  }
  function timeAgo(d) {
    var t = new Date(d); if (isNaN(t.getTime())) return "";
    var mins = Math.floor((Date.now() - t.getTime()) / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return mins + " min ago";
    var h = Math.floor(mins / 60); if (h < 24) return h + (h === 1 ? " hr" : " hrs") + " ago";
    var dd = Math.floor(h / 24); if (dd < 7) return dd + (dd === 1 ? " day" : " days") + " ago";
    return when(d).split(",")[0];
  }
  function readMins(text) {
    var w = (String(text || "").trim().match(/\S+/g) || []).length;
    return Math.max(1, Math.round(w / 200));
  }

  /* ---------- styles ---------- */
  var BASE_CSS =
    ".ax{max-width:1180px;margin:0 auto;padding:16px 20px 10px;font-family:var(--font)}" +
    ".ax-back{display:inline-block;margin:0 0 14px;font-size:.85rem;font-weight:700;color:var(--muted)}" +
    ".ax-back:hover{color:var(--ink)}" +
    ".ax-kick{margin:0 0 9px;font-size:.72rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}" +
    ".ax-kick b{color:var(--dg-accent);font-weight:800}" +
    ".ax-title{margin:0 0 14px -20px;padding:2px 0 2px 14px;border-left:6px solid var(--dg-accent);font-size:clamp(1.5rem,5.8vw,2rem);line-height:1.2;font-weight:700;letter-spacing:-.005em;color:var(--ink)}" +
    ".ax-by{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 5px;font-size:.85rem}" +
    ".ax-av{width:22px;height:22px;border-radius:50%;object-fit:cover;background:var(--card)}" +
    ".ax-name{font-weight:700;border-bottom:1px solid var(--ink);line-height:1.2}" +
    ".ax-badge{width:16px;height:16px;flex:0 0 auto}" +
    ".ax-meta{margin:0 0 16px;font-size:.78rem;color:var(--muted)}" +
    ".ax-fig{margin:0}" +
    ".ax-fig img{display:block;width:100%;height:auto;border-radius:var(--dgt-r,3px);background:var(--card)}" +
    ".ax-cap{margin:8px 0 0;font:.8rem/1.45 Georgia,'Times New Roman',serif;color:var(--muted)}" +
    ".ax-act{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 20px}" +
    ".ax-act a,.ax-act button{display:inline-block;padding:6px 11px;border:1px solid var(--line);border-radius:3px;background:var(--bg);color:var(--ink);font:500 .78rem var(--font);cursor:pointer}" +
    ".ax-act a:hover,.ax-act button:hover{background:var(--card)}" +
    ".ax-wrap{display:grid;gap:10px}" +
    ".ax-main{min-width:0}" +
    ".ax-vid{position:relative;aspect-ratio:16/9;overflow:hidden;background:#000;margin:0 0 20px;border-radius:var(--dgt-r,3px)}" +
    ".ax-vid iframe,.ax-vid video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}" +
    ".ax-body{font-family:Georgia,'Times New Roman',serif;font-size:1.06rem;line-height:1.65;color:var(--ink)}" +
    ".ax-body p{margin:0 0 1.15em}" +
    ".ax-body h2{margin:1.5em 0 .5em;font:800 1.3rem/1.25 var(--font);color:var(--ink)}" +
    ".ax-gal{display:grid;gap:14px;margin:6px 0 20px}" +
    ".ax-gal img{display:block;width:100%;height:auto;border-radius:var(--dgt-r,3px)}" +
    ".ax-ad{margin:22px 0;padding:6px 0 10px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);text-align:center;min-height:120px}" +
    ".ax-ad span{display:block;margin-bottom:8px;font-size:.65rem;letter-spacing:.08em;color:var(--muted)}" +
    ".ax-tags{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}" +
    ".ax-tags a{padding:6px 12px;border:1px solid var(--line);border-radius:999px;font-size:.8rem;font-weight:700;color:var(--muted)}" +
    ".ax-tags a:hover{color:var(--ink);border-color:var(--ink)}" +
    ".ax-side h2,.ax-up h2{margin:0 0 12px;font-size:1.3rem;font-weight:800;color:var(--ink)}" +
    ".ax-pl{list-style:none;margin:0;padding:0}" +
    ".ax-pl li{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--line)}" +
    ".ax-pl li:first-child{border-top:0;padding-top:2px}" +
    ".ax-pl b{flex:0 0 auto;min-width:22px;font-size:1.05rem;font-weight:800;line-height:1.3}" +
    ".ax-pl a{font-size:.95rem;font-weight:500;line-height:1.3}.ax-pl a:hover,.ax-u:hover .t{text-decoration:underline}" +
    ".ax-up{margin-top:28px;padding-top:16px;border-top:1px solid var(--line)}" +
    ".ax-ug{display:grid;gap:20px 14px;grid-template-columns:repeat(2,minmax(0,1fr))}" +
    ".ax-u{display:block}" +
    ".ax-u img,.ax-u .no{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:var(--dgt-r,3px);background:var(--card);margin:0 0 7px}" +
    ".ax-u .t{display:block;font-size:.9rem;font-weight:500;line-height:1.3}" +
    ".ax-u small{display:block;margin-top:6px;font-size:.66rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}" +
    ".ax-err{padding:70px 10px;text-align:center;color:var(--muted)}.ax-err a{color:var(--dg-accent);font-weight:700}" +
    "@media(min-width:900px){.ax-ug{grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}.ax-u .t{font-size:1rem}}" +
    "@media(min-width:1000px){" +
      ".ax{padding-top:28px}" +
      ".ax-title{margin-left:0;padding-left:20px;border-left-width:8px;font-size:clamp(2.1rem,3.3vw,2.9rem)}" +
      ".ax-kick{font-size:.78rem}.ax-by,.ax-meta{font-size:.95rem}.ax-cap{font-size:.88rem}.ax-act a,.ax-act button{font-size:.88rem}" +
      ".ax-fig img{aspect-ratio:16/9;object-fit:cover}" +
      ".ax-wrap{grid-template-columns:minmax(0,1fr) 320px;gap:60px}" +
      ".ax-main{max-width:720px}.ax-body{font-size:1.22rem}.ax-body h2{font-size:1.6rem}" +
      ".ax-side{align-self:start;position:sticky;top:20px}" +
      ".ax-up{margin-top:40px}" +
    "}";

  function addBaseStyle() {
    if (document.getElementById("dga-base")) return;
    var st = document.createElement("style");
    st.id = "dga-base";
    st.textContent = BASE_CSS;
    document.head.appendChild(st);
  }

  /* The theme engine (site-themes.js) calls DGA.css(settings) to restyle the story page from Admin > Site Builder. */
  window.DGA = {
    css: function (a) {
      a = a || {};
      var o = [], F = (window.DGT && window.DGT.FONTS) || {};
      if (a.hfont && F[a.hfont]) o.push(".ax-title,.ax-body h2{font-family:" + F[a.hfont][0] + "}");
      if (/^(400|500|700|800|900)$/.test(String(a.hweight || ""))) o.push(".ax-title{font-weight:" + a.hweight + "}");
      if (a.hcase === "uppercase") o.push(".ax-title{text-transform:uppercase}");
      if (/^#[0-9a-f]{6}$/i.test(a.accent || "")) o.push(".ax{--dg-accent:" + a.accent + "}");
      if (/^#[0-9a-f]{6}$/i.test(a.bg || "")) o.push("body{background:" + a.bg + "}");
      if (/^#[0-9a-f]{6}$/i.test(a.ink || "")) o.push(".ax{--ink:" + a.ink + "}");
      if (a.bodysize >= 15 && a.bodysize <= 26) o.push(".ax-body{font-size:" + Number(a.bodysize) / 16 + "rem}");
      if (a.lineh >= 1.3 && a.lineh <= 2.2) o.push(".ax-body{line-height:" + Number(a.lineh) + "}");
      if (a.bodyfont === "theme") o.push(".ax-body{font-family:var(--font)}");
      return o.join("\n");
    }
  };

  function badge(b) {
    if (!b) return "";
    var color = b.kind === "owner" ? "#f97316" : "#1d9bf0", pts = [];
    for (var i = 0; i < 48; i++) {
      var ang = (i / 48) * Math.PI * 2, r = 9.2 + 1.1 * Math.cos(8 * ang);
      pts.push((12 + r * Math.cos(ang)).toFixed(2) + "," + (12 + r * Math.sin(ang)).toFixed(2));
    }
    var t = esc(b.title || "Verified");
    return '<svg class="ax-badge" viewBox="0 0 24 24" role="img" aria-label="' + t + '"><title>' + t + '</title><polygon points="' + pts.join(" ") + '" fill="' + color + '"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function adHtml() {
    return '<div class="ax-ad"><span>ADVERTISEMENT</span><ins class="adsbygoogle" style="display:block" data-ad-client="' + AD_CLIENT + '" data-ad-slot="' + AD_SLOT + '" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';
  }
  /* Blank line = new paragraph. A line that starts with "## " becomes a bold sub-heading. Ads go after paragraph 2, then every 6. */
  function bodyHtml(text) {
    var blocks = String(text || "").replace(/\r\n/g, "\n").split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
    var out = "", n = 0;
    blocks.forEach(function (p) {
      if (/^##\s+/.test(p)) { out += "<h2>" + esc(p.replace(/^##\s+/, "")) + "</h2>"; return; }
      out += "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>";
      n++;
      if (AD_SLOT && (n === 2 || (n > 2 && (n - 2) % 6 === 0))) out += adHtml();
    });
    return out;
  }
  function pictureList(v) {
    var l = v;
    if (typeof l === "string") { try { l = JSON.parse(l); } catch (e) { l = []; } }
    return Array.isArray(l) ? l.filter(isHttps) : [];
  }

  function setMeta(a) {
    document.title = a.title + " | David Gist Media";
    var t = document.getElementById("page-title"); if (t) t.textContent = document.title;
    function meta(sel, val) {
      var m = document.querySelector(sel);
      if (!m) {
        m = document.createElement("meta");
        var k = sel.match(/\[(name|property)="([^"]+)"\]/);
        m.setAttribute(k[1], k[2]);
        document.head.appendChild(m);
      }
      m.setAttribute("content", val);
    }
    var desc = a.excerpt || String(a.content || "").slice(0, 160);
    meta('meta[name="description"]', desc);
    meta('meta[property="og:title"]', a.title);
    meta('meta[property="og:description"]', desc);
    meta('meta[property="og:type"]', "article");
    meta('meta[property="og:url"]', location.href);
    if (isHttps(a.image_url)) meta('meta[property="og:image"]', a.image_url);
  }

  function actions(a) {
    var u = encodeURIComponent(location.href), t = encodeURIComponent(a.title);
    return '<div class="ax-act">' +
      (navigator.share ? '<button type="button" data-share="1">Share</button>' : "") +
      '<a href="https://wa.me/?text=' + t + "%20" + u + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a href="https://twitter.com/intent/tweet?text=' + t + "&url=" + u + '" target="_blank" rel="noopener">X</a>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + u + '" target="_blank" rel="noopener">Facebook</a>' +
      '<button type="button" data-copy="1">Copy link</button></div>';
  }

  function render(a, auth) {
    var pics = [a.image_url].concat(pictureList(a.images)).filter(isHttps);
    var hero = pics[0], more = pics.slice(1, 7);
    var kick = String(a.label == null ? "" : a.label).trim() || LABEL[a.category] || a.category || "News";
    var name = a.author || "Davidgistmedia";
    var tags = String(a.tags || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 8);

    var video = "";
    String(a.video_url || "").split(/[\s,]+/).filter(isHttps).slice(0, 2).forEach(function (u) {
      var yt = youtubeId(u);
      video += yt
        ? '<div class="ax-vid"><iframe src="https://www.youtube-nocookie.com/embed/' + yt + '?rel=0&playsinline=1" title="Video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>'
        : '<div class="ax-vid"><video controls playsinline preload="metadata" src="' + esc(u) + '"></video></div>';
    });

    var act = actions(a);
    root.innerHTML =
      '<div class="ax-in">' +
      '<a class="ax-back" href="' + HOME + '">&larr; Back to home</a>' +
      '<div class="ax-kick"><b>' + esc(kick) + '</b> &middot; ' + readMins(a.content) + ' min read</div>' +
      '<h1 class="ax-title">' + esc(a.title) + '</h1>' +
      '<div class="ax-by"><span>By</span>' +
      (auth.avatar ? '<img class="ax-av" src="' + esc(optImg(auth.avatar, 80)) + '" alt="">' : "") +
      '<a class="ax-name" href="' + AUTHOR_PAGE + "?name=" + encodeURIComponent(name) + '">' + esc(name) + '</a>' + badge(auth.badge) + '</div>' +
      '<div class="ax-meta">Published ' + esc(when(a.published_at)) + '</div>' +
      (hero ? '<figure class="ax-fig"><img src="' + esc(optImg(hero, 1400)) + '" alt="' + esc(a.image_caption || a.title) + '" fetchpriority="high">' +
        (a.image_caption ? '<figcaption class="ax-cap">' + esc(a.image_caption) + '</figcaption>' : "") + '</figure>' : "") +
      act +
      '<div class="ax-wrap"><article class="ax-main">' +
      video +
      '<div class="ax-body">' + bodyHtml(a.content) + '</div>' +
      (more.length ? '<div class="ax-gal">' + more.map(function (u) { return '<img src="' + esc(optImg(u, 1000)) + '" alt="" loading="lazy">'; }).join("") + '</div>' : "") +
      (tags.length ? '<div class="ax-tags">' + tags.map(function (t) { return '<a href="' + HOME + "?q=" + encodeURIComponent(t) + '">' + esc(t) + '</a>'; }).join("") + '</div>' : "") +
      act +
      '</article>' +
      '<aside class="ax-side" id="ax-side"><h2>Most popular</h2><ol class="ax-pl" id="ax-pop"></ol></aside></div>' +
      '<section class="ax-up" id="ax-up" hidden><h2>Up next</h2><div class="ax-ug" id="ax-ug"></div></section>' +
      '</div>';

    root.addEventListener("click", function (e) {
      var c = e.target.closest("[data-copy]"), s = e.target.closest("[data-share]");
      if (c) {
        var done = function () { var old = c.textContent; c.textContent = "Copied"; setTimeout(function () { c.textContent = old; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, function () {}); else done();
      }
      if (s && navigator.share) navigator.share({ title: a.title, url: location.href }).catch(function () {});
    });

    if (AD_SLOT) {
      root.querySelectorAll("ins.adsbygoogle").forEach(function () {
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
      });
    }
  }

  async function loadExtras(a) {
    try {
      var rel = await sb.from("articles").select("slug,title,image_url,category,content,published_at")
        .neq("slug", a.slug).not("category", "in", "(sports,yoruba)").order("published_at", { ascending: false }).limit(24);
      var all = (rel && rel.data) || [];
      var same = all.filter(function (r) { return r.category === a.category; });
      var list = same.concat(all.filter(function (r) { return r.category !== a.category; })).slice(0, 4);
      if (list.length) {
        document.getElementById("ax-ug").innerHTML = list.map(function (r) {
          return '<a class="ax-u" href="' + PAGE + "?slug=" + encodeURIComponent(r.slug) + '">' +
            (isHttps(r.image_url) ? '<img src="' + esc(optImg(r.image_url, 500)) + '" alt="" loading="lazy">' : '<span class="no"></span>') +
            '<span class="t">' + esc(r.title) + '</span><small>' + readMins(r.content) + ' min read</small></a>';
        }).join("");
        document.getElementById("ax-up").hidden = false;
      }
    } catch (e) {}
    try {
      var pop = await sb.from("articles").select("slug,title,likes").neq("slug", a.slug)
        .not("category", "in", "(sports,yoruba)").order("published_at", { ascending: false }).limit(30);
      var pl = ((pop && pop.data) || []).sort(function (x, y) { return (y.likes || 0) - (x.likes || 0); }).slice(0, 8);
      var ol = document.getElementById("ax-pop");
      if (ol) ol.innerHTML = pl.map(function (p, i) { return '<li><b>' + (i + 1) + '</b><a href="' + PAGE + "?slug=" + encodeURIComponent(p.slug) + '">' + esc(p.title) + '</a></li>'; }).join("");
      if (!pl.length) { var sd = document.getElementById("ax-side"); if (sd) sd.hidden = true; }
    } catch (e) {}
  }

  async function authorInfo(name) {
    var out = { badge: null, avatar: "" };
    try {
      var v = await sb.from("verified_authors").select("name,title,kind");
      (v.data || []).forEach(function (x) { if (String(x.name || "").trim().toLowerCase() === String(name).trim().toLowerCase()) out.badge = x; });
    } catch (e) {}
    try {
      var p = await sb.from("profiles").select("avatar_url").ilike("full_name", name).limit(1).maybeSingle();
      if (p && p.data && isHttps(p.data.avatar_url)) out.avatar = p.data.avatar_url;
    } catch (e) {}
    return out;
  }

  async function init() {
    addBaseStyle();
    var slug = new URLSearchParams(location.search).get("slug");
    if (!slug) { root.innerHTML = '<div class="ax-err">No story selected. <a href="' + HOME + '">Back to home</a></div>'; return; }
    if (!sb) { root.innerHTML = '<div class="ax-err">We can\'t load this story right now. Check your connection and refresh.</div>'; return; }
    var r = await sb.from("articles").select("*").eq("slug", slug).maybeSingle();
    if (r.error || !r.data) {
      root.innerHTML = '<div class="ax-err">This story could not be found. <a href="' + HOME + '">Back to home</a></div>';
      return;
    }
    var a = r.data;
    setMeta(a);
    var auth = await authorInfo(a.author || "Davidgistmedia");
    render(a, auth);
    loadExtras(a);
    try { window.dispatchEvent(new Event("dgt:apply")); } catch (e) {}
  }

  init();
})();
