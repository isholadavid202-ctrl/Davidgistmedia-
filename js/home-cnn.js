/* David Gist Media - CNN-style homepage for computers (screens 900px and wider).
   index.html calls window.DGH.page(...) and uses what it returns. Phones are not affected. */
(function () {
  "use strict";

  var CSS = [
    ".hc-top{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr)}",
    ".hc-main{min-width:0;padding-right:36px;border-right:1px solid var(--line)}",
    ".hc-rail{min-width:0;padding-left:36px}",
    ".hc-live{margin:0 0 26px;padding:0 0 26px;border-bottom:1px solid var(--line)}",
    ".hc-row{margin:0 0 22px;padding:0 0 22px;border-bottom:1px solid var(--line)}",
    ".hc-row:last-child{border-bottom:0;margin-bottom:0;padding-bottom:0}",
    ".hc-rm{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,8fr);gap:0 24px;align-items:start}",
    ".hc-rt h3{font-size:1.4rem;font-weight:700;line-height:1.2;letter-spacing:-.005em}",
    ".hc-row:first-child .hc-rt h3{font-size:1.75rem}",
    ".hc-k{display:block;margin:0 0 7px;font-size:.78rem;font-weight:800;color:var(--ink)}",
    ".hc-sum{margin:10px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:.92rem;line-height:1.5;color:var(--muted)}",
    ".hc-ri img,.hc-ri .noimg{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:3px;background:var(--card)}",
    ".hc-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px;margin-top:22px}",
    ".hc-tx{display:block;padding:12px 0 0;border-top:1px solid var(--line);font-size:.92rem;font-weight:500;line-height:1.35}",
    ".hc-tx .vt{margin-top:8px;font-size:.85rem}",
    ".hc-rm:hover h3,.hc-tx:hover span,.hc-af:hover h3,.hc-th:hover .hc-tht,.hc-c:hover .hc-ct,.hc-cbig:hover h3,.hc-ftl a:hover h3,.hc-dr2:hover span,.hc-dbig:hover b{text-decoration:underline}",
    ".hc-rail .dev{margin-top:0}",
    ".hc-rail .dev-time{flex:0 0 26%;font-size:.75rem}",
    ".hc-rail .dev-t{font-size:.95rem;font-weight:500}",
    ".hc-ac{margin-top:30px}",
    ".hc-aim{position:relative;display:block;margin:0 0 10px}",
    ".hc-aim img,.hc-aim .noimg{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:3px;background:var(--card)}",
    ".hc-tag{position:absolute;left:0;top:0;padding:3px 8px;background:var(--bg);color:var(--ink);font-size:.72rem;font-weight:800}",
    ".hc-af{display:block;margin:0 0 6px}",
    ".hc-af h3{font-size:1.15rem;font-weight:700;line-height:1.28}",
    ".hc-th{display:flex;gap:14px;padding:14px 0;border-top:1px solid var(--line);align-items:flex-start}",
    ".hc-thi{flex:0 0 38%}",
    ".hc-thi img,.hc-thi .noimg{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:3px;background:var(--card)}",
    ".hc-thb{min-width:0}",
    ".hc-thb b{display:block;margin:0 0 4px;font-size:.78rem;font-weight:800}",
    ".hc-tht{display:block;font-size:.92rem;font-weight:500;line-height:1.3}",
    ".hc-thb .vt{margin-top:6px;font-size:.85rem}",
    ".hc-sec{margin-top:46px}",
    ".hc-g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px}",
    ".hc-c{display:block}",
    ".hc-ci{display:block;margin:0 0 9px}",
    ".hc-ci img,.hc-ci .noimg{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:3px;background:var(--card)}",
    ".hc-ct{display:block;font-size:.95rem;font-weight:500;line-height:1.3}",
    ".hc-c .vt{margin-top:6px;font-size:.85rem}",
    ".hc-sc{position:relative;display:block;aspect-ratio:4/5;border-radius:3px;overflow:hidden;background:#222;color:#fff}",
    ".hc-sc img,.hc-sc .noimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;aspect-ratio:auto;border-radius:0}",
    ".hc-sc::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.9),rgba(0,0,0,.35) 45%,rgba(0,0,0,0) 72%)}",
    ".hc-sct{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:14px}",
    ".hc-sct b{display:block;font-size:1rem;font-weight:700;line-height:1.25;color:#fff}",
    ".hc-sc:hover b{text-decoration:underline}",
    ".hc-sct .vt{color:#fff;margin-top:8px;font-size:.85rem}",
    ".hc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 44px;margin-top:46px}",
    ".hc-cb{min-width:0}",
    ".hc-cbig{display:block;margin:0 0 14px}",
    ".hc-cbi{position:relative;display:block;margin:0 0 10px}",
    ".hc-cbi img,.hc-cbi .noimg{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:3px;background:var(--card)}",
    ".hc-cbig h3{font-size:1.2rem;font-weight:700;line-height:1.25}",
    ".hc-ft{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.9fr) minmax(0,1fr);gap:0 28px;margin-top:46px;padding-top:26px;border-top:1px solid var(--line);align-items:start}",
    ".hc-ftl h3{font-size:1.2rem;font-weight:700;line-height:1.25}",
    ".hc-fti img,.hc-fti .noimg{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:3px;background:var(--card)}",
    ".hc-ftr .hc-th:first-child{border-top:0;padding-top:0}",
    ".hc-dark{margin-top:52px;padding:28px 28px 10px;background:#0b0b0b;color:#fff}",
    ".hc-dark h2{font-size:1.5rem;font-weight:800;margin:0 0 20px;color:#fff}",
    ".hc-dgrid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:0 36px;align-items:start}",
    ".hc-dbig{position:relative;display:block;aspect-ratio:16/10;border-radius:3px;overflow:hidden;background:#222}",
    ".hc-dbig img,.hc-dbig .noimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;aspect-ratio:auto;border-radius:0}",
    ".hc-dbig::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.88),rgba(0,0,0,0) 65%)}",
    ".hc-dbig b{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:20px;font-size:1.35rem;font-weight:700;line-height:1.2;color:#fff}",
    ".hc-dr2{display:flex;gap:14px;padding:14px 0;border-top:1px solid #2b2b2b;align-items:flex-start}",
    ".hc-dr2:first-child{border-top:0;padding-top:0}",
    ".hc-dr2 .hc-thi{flex:0 0 34%}",
    ".hc-dr2 span.hc-tht{color:#fff;font-weight:500}"
  ].join("\n");

  function addCss() {
    if (document.getElementById("dgh-css")) return;
    var s = document.createElement("style");
    s.id = "dgh-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  window.DGH = {
    page: function (list, X) {
      if (!list || !list.length) return null;
      addCss();
      var E = X.esc, used = {};
      var CATS = (X.cats || []).filter(function (c) { return c[0] !== "sports" && c[0] !== "yoruba"; });

      function mark(a) { used[a.id] = 1; return a; }
      function take(n, f) {
        var out = [];
        for (var i = 0; i < list.length && out.length < n; i++) {
          var a = list[i];
          if (used[a.id]) continue;
          if (f && !f(a)) continue;
          out.push(mark(a));
        }
        return out;
      }
      function peek(c) { return list.filter(function (a) { return !used[a.id] && a.category === c[0]; }).length; }
      function lab(a) { return String(a.label == null ? "" : a.label).trim(); }
      function hasVid(a) { return X.videoList(a).length > 0; }
      function catName(a) { return (X.label && X.label[a.category]) || a.category || "News"; }

      function txt(a) { return '<a class="hc-tx" ' + X.href(a) + '><span>' + E(a.title) + '</span>' + X.dur(a) + '</a>'; }
      function row(a, pair) {
        return '<article class="hc-row"><a class="hc-rm" ' + X.href(a) + '><div class="hc-rt">' +
          (lab(a) ? '<span class="hc-k">' + E(lab(a)) + '</span>' : '') +
          '<h3>' + E(a.title) + '</h3>' +
          (a.excerpt ? '<p class="hc-sum">' + E(a.excerpt) + '</p>' : '') + X.dur(a) +
          '</div><div class="hc-ri">' + X.picture(a, 900) + '</div></a>' +
          (pair && pair.length ? '<div class="hc-pair">' + pair.map(txt).join("") + '</div>' : '') + '</article>';
      }
      function thumb(a) {
        return '<a class="hc-th" ' + X.href(a) + '><span class="hc-thi">' + X.picture(a, 400) + '</span><span class="hc-thb"><b>' +
          E(lab(a) || catName(a)) + '</b><span class="hc-tht">' + E(a.title) + '</span>' + X.dur(a) + '</span></a>';
      }
      function card(a) {
        return '<a class="hc-c" ' + X.href(a) + '><span class="hc-ci">' + X.picture(a, 500) + '</span><span class="hc-ct">' + E(a.title) + '</span>' + X.dur(a) + '</a>';
      }
      function short(a) {
        return '<a class="hc-sc" ' + X.href(a) + '>' + X.picture(a, 600) + '<span class="hc-sct"><b>' + E(a.title) + '</b>' + X.dur(a) + '</span></a>';
      }
      function catBlock(c, items) {
        var big = items[0];
        return '<section class="hc-cb">' + X.head(c[1], X.sectionLink(c[0]), "More " + E(c[1]) + " &rsaquo;") +
          '<a class="hc-cbig" ' + X.href(big) + '><span class="hc-cbi">' + X.picture(big, 800) +
          (lab(big) ? '<span class="hc-tag">' + E(lab(big)) + '</span>' : '') + '</span><h3>' + E(big.title) + '</h3></a>' +
          items.slice(1).map(txt).join("") + '</section>';
      }
      function feat(c, items) {
        var f = items[0];
        return '<section class="hc-ft"><div class="hc-ftl"><span class="hc-k">' + E(c[1]) + '</span><a ' + X.href(f) + '><h3>' + E(f.title) + '</h3>' +
          (f.excerpt ? '<p class="hc-sum">' + E(f.excerpt) + '</p>' : '') + '</a></div>' +
          '<a class="hc-fti" ' + X.href(f) + '>' + X.picture(f, 900) + '</a>' +
          '<div class="hc-ftr">' + items.slice(1).map(thumb).join("") + '</div></section>';
      }
      function darkThumb(a) {
        return '<a class="hc-dr2" ' + X.href(a) + '><span class="hc-thi">' + X.picture(a, 300) + '</span><span class="hc-thb"><span class="hc-tht">' + E(a.title) + '</span></span></a>';
      }

      /* 1. choose the stories (each story is used only once) */
      var lead0 = X.live ? null : (list.filter(function (a) { return a.featured; })[0] || list[0]);
      if (lead0) mark(lead0);
      list.filter(function (a) { return /^developing$/i.test(lab(a)); }).slice(0, 5).forEach(mark);

      var rowsStories = lead0 ? [lead0].concat(take(2)) : take(3);
      var pairs = [take(2), take(2), take(2)];
      var across = take(4);
      var more = take(4);
      var shorts = take(4, hasVid);

      /* 2. the top: stories on the left, the side column on the right */
      var rowsHtml = rowsStories.map(function (a, i) { return row(a, pairs[i]); }).join("");
      var rail = X.devBlock(list);
      if (across.length) {
        var f = across[0];
        rail += '<section class="hc-ac">' + X.head("Across our coverage") +
          '<a class="hc-af" ' + X.href(f) + '><span class="hc-aim">' + X.picture(f, 700) +
          '<span class="hc-tag">' + E(lab(f) || catName(f)) + '</span></span><h3>' + E(f.title) + '</h3></a>' +
          across.slice(1).map(thumb).join("") + '</section>';
      }
      var top = '<div class="hc-top"><div class="hc-main">' +
        (X.live ? '<div class="hc-live">' + X.liveDesk([]) + '</div>' : '') +
        '<div class="hc-rows">' + rowsHtml + '</div></div><aside class="hc-rail">' + rail + '</aside></div>';

      if (more.length) top += '<section class="hc-sec">' + X.head("More top stories") + '<div class="hc-g4">' + more.map(card).join("") + '</div></section>';
      if (shorts.length > 1) top += '<section class="hc-sec">' + X.head("Watch") + '<div class="hc-g4">' + shorts.map(short).join("") + '</div></section>';

      /* 3. category blocks: two side by side, then picture rows */
      var pairCats = [], featCats = [];
      CATS.forEach(function (c) {
        var n = peek(c);
        if (n >= 2 && pairCats.length < 4) pairCats.push(c);
        else if (n >= 3 && featCats.length < 3) featCats.push(c);
      });
      var blocks = pairCats.map(function (c) { return catBlock(c, take(3, function (a) { return a.category === c[0]; })); });
      var rest = "";
      for (var i = 0; i < blocks.length; i += 2) rest += '<div class="hc-two">' + blocks[i] + (blocks[i + 1] || "") + '</div>';
      featCats.forEach(function (c) { rest += feat(c, take(5, function (a) { return a.category === c[0]; })); });

      /* 4. dark box at the bottom: the most liked stories */
      var liked = list.slice().filter(function (a) { return (a.likes || 0) > 0; })
        .sort(function (a, b) { return (b.likes || 0) - (a.likes || 0); }).slice(0, 5);
      if (liked.length < 3) liked = list.slice(0, 5);
      if (liked.length >= 3) {
        rest += '<section class="hc-dark"><h2>In case you missed it</h2><div class="hc-dgrid"><a class="hc-dbig" ' + X.href(liked[0]) + '>' +
          X.picture(liked[0], 1000) + '<b>' + E(liked[0].title) + '</b></a><div>' + liked.slice(1).map(darkThumb).join("") + '</div></div></section>';
      }
      return { top: top, rest: rest };
    }
  };
})();
