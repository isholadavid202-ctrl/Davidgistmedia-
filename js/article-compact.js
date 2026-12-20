/* David Gist Media - compact CNN look for story pages (main, Sport and Yoruba). Load it BEFORE article-view.js. */
(function () {
  var errs = [];
  window.addEventListener("error", function (e) { errs.push((e.message || "error") + " (" + String(e.filename || "").split("/").pop() + ":" + (e.lineno || "?") + ")"); });
  window.addEventListener("unhandledrejection", function (e) { errs.push("Promise error: " + ((e.reason && e.reason.message) || e.reason)); });

  var css =
    /* the section name in the label line is red on every site (the Sport yellow would be hard to read) */
    ".ax .ax-kick b{color:var(--red);font-weight:800}" +
    ".ax .ax-title{font-size:clamp(1.5rem,5.8vw,2rem);line-height:1.2;font-weight:700}" +
    ".ax .ax-by{font-size:.85rem;margin:10px 0 14px}" +
    ".ax .ax-av{flex:0 0 24px;width:24px;height:24px}" +
    ".ax .ax-text p{font-size:1.06rem}" +
    /* Up next: bold headlines */
    ".ax .ax-h{font-size:1.35rem;font-weight:800}" +
    ".ax .ax-unt{font-size:.97rem;font-weight:700;line-height:1.28;color:var(--ink)}" +
    ".ax .ax-unm{font-size:.68rem;font-weight:700;margin-top:6px}" +
    /* Most popular */
    ".ax .ax-pl li::before{color:var(--ink);font-weight:800;font-size:1.05rem}" +
    ".ax .ax-pl a{font-size:.97rem;font-weight:600;line-height:1.3}" +
    "@media(max-width:899px){" +
      ".ax .ax-titlewrap{margin-left:-20px}" +
      ".ax .ax-upgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 14px}" +
      ".ax .ax-un{display:block;padding:0;border:0}.ax .ax-un:first-child{padding:0}" +
      ".ax .ax-un .im{display:block;margin-bottom:8px}" +
      ".ax .ax-un .im img,.ax .ax-un .im .noimg{aspect-ratio:16/10}" +
    "}" +
    "@media(min-width:900px){.ax .ax-title{font-size:clamp(2.1rem,3.3vw,2.8rem)}.ax .ax-text p{font-size:1.2rem}.ax .ax-unt{font-size:1.05rem}}" +
    ".ax-fail{margin:20px 0;padding:14px;border:2px solid #b00020;border-radius:8px;background:#fdeaea;color:#5c0010;font:.85rem/1.5 system-ui,sans-serif;word-break:break-word}";
  var st = document.createElement("style");
  st.id = "ax-compact";
  st.textContent = css;
  document.head.appendChild(st);

  function kick() {
    var k = document.querySelector(".ax-kick");
    if (!k || k.querySelector("b")) return;
    var t = k.textContent.split(" \u00b7 ");
    if (t.length < 2) return;
    var b = document.createElement("b");
    b.textContent = t[0];
    k.textContent = "";
    k.appendChild(b);
    k.appendChild(document.createTextNode(" \u00b7 " + t.slice(1).join(" \u00b7 ")));
  }
  function watch() {
    var root = document.getElementById("article-root");
    if (!root) return;
    kick();
    new MutationObserver(kick).observe(root, { childList: true, subtree: true });
    setTimeout(function () {
      if (document.querySelector(".ax-main")) return;
      var box = document.createElement("div");
      box.className = "ax-fail";
      box.textContent = "The story page script did not start. " + (errs.length ? "Error: " + errs.join(" | ") : "No error was reported, so a file may be missing or an old copy is cached. Open /check.html and tap Fix this phone now.");
      root.appendChild(box);
    }, 6000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
})();
