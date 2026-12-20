/* David Gist Media - gives live.html, live-audio.html, podcasts.html and podcast.html
   exactly the same head as the homepage: grey date bar with the signed-in name, a light header
   (menu, search, "David Gist Media", moon button) and the menu tabs.
   All sizes are in px (same values the homepage uses), so these pages cannot make it look bigger or smaller.
   Add ONE line to the <head> of each of those four pages (see the answer). */
(function () {
  "use strict";

  /* the homepage font */
  try {
    if (!document.getElementById("dgh-font")) {
      var fl = document.createElement("link");
      fl.id = "dgh-font";
      fl.rel = "stylesheet";
      fl.href = "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap";
      (document.head || document.documentElement).appendChild(fl);
    }
  } catch (e) {}

  var P = "html body ";
  var css = [
    /* the homepage colours (light, then night mode) */
    ":root{--hh-bg:#ffffff;--hh-ink:#111111;--hh-muted:#5f5f5f;--hh-line:#dcdcd8;--hh-card:#f1f1f1;--hh-red:#c8102e}",
    "html[data-theme=\"dark\"]{--hh-bg:#0f0f10;--hh-ink:#f2f2ef;--hh-muted:#a9a9a4;--hh-line:#2a2a2c;--hh-card:#1a1a1c;--hh-red:#e11d3a}",

    /* grey bar: date on the left, account on the right */
    P + ".sp-util{background:var(--hh-card);border-bottom:1px solid var(--hh-line);font-family:Roboto,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;line-height:1.4}",
    P + ".sp-util .hd-in{max-width:1400px;margin:0 auto;padding:7px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12.48px;line-height:1.4;color:var(--hh-muted)}",
    P + ".sp-account{color:var(--hh-ink);font-weight:700;font-size:13.12px;line-height:1.4;display:inline-flex;align-items:center;gap:7px;min-width:0;max-width:65%;white-space:nowrap;padding:6px 0}",

    /* header: menu, search, name, moon button */
    P + ".sp-top{background:var(--hh-bg);color:var(--hh-ink);border-bottom:1px solid var(--hh-line);font-family:Roboto,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;line-height:1.4}",
    P + ".sp-top .hd-in{max-width:1400px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;gap:6px}",
    P + ".sp-brand{margin-left:6px;font:700 25.6px/1 Georgia,'Times New Roman',serif;letter-spacing:-.01em;color:var(--hh-ink);white-space:nowrap}",
    P + ".sp-brand span{color:var(--hh-red)}",
    P + ".sp-btn{width:34px;height:34px;border-radius:50%;border:1px solid var(--hh-line);background:transparent;color:var(--hh-ink);cursor:pointer;display:grid;place-items:center;padding:0}",
    P + "#menu-btn," + P + "#search-btn{border:0;width:36px;height:36px;color:var(--hh-ink)}",

    /* menu tabs */
    P + ".sp-nav{position:sticky;top:0;z-index:30;background:var(--hh-bg);border-bottom:1px solid var(--hh-line);font-family:Roboto,system-ui,-apple-system,'Segoe UI',Arial,sans-serif}",
    P + ".sp-nav .hd-in{max-width:1400px;margin:0 auto;padding:0 20px;display:flex;overflow-x:auto;scrollbar-width:none}",
    P + ".sp-nav a{flex:0 0 auto;padding:15px 15px 12px;font-weight:700;font-size:15.2px;line-height:1.4;color:var(--hh-muted);border-bottom:3px solid transparent;white-space:nowrap}",
    P + ".sp-nav a:hover{color:var(--hh-ink)}",
    P + ".sp-nav a.on{color:var(--hh-ink);border-bottom-color:var(--hh-red)}",

    /* small phones */
    "@media(max-width:520px){" +
      P + ".sp-top .hd-in{padding:10px 14px}" +
      P + ".sp-brand{font-size:18.4px}" +
      P + ".sp-util .hd-in{padding:7px 14px}" +
      P + ".sp-nav .hd-in{padding:0 8px}" +
    "}",
    "@media(max-width:360px){" +
      P + ".sp-brand{font-size:16.32px}" +
      P + ".sp-btn{width:30px;height:30px}" +
    "}",

    /* computers */
    "@media(min-width:900px){" +
      P + ".sp-util .hd-in," + P + ".sp-nav .hd-in{padding-left:32px;padding-right:32px}" +
      P + ".sp-top{border-bottom:0}" +
      P + ".sp-top .hd-in{padding:20px 24px 16px}" +
      P + ".sp-brand{font-size:38.4px;letter-spacing:-.02em;margin-left:12px}" +
      P + ".sp-nav{border-top:1px solid var(--hh-line);border-bottom:2px solid var(--hh-ink)}" +
      P + ".sp-nav a{padding:13px 16px 11px;font-size:14.72px;color:var(--hh-ink)}" +
      P + ".sp-nav a.on{border-bottom-color:var(--hh-red)}" +
    "}"
  ].join("\n");

  var st = document.createElement("style");
  st.id = "dgh-head";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  /* the name reads "David Gist Media", like the homepage */
  function fixBrand() {
    [].forEach.call(document.querySelectorAll(".sp-brand"), function (a) {
      if (a.querySelector(".logo-tag")) return;
      a.innerHTML = "David<span> Gist Media</span>";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fixBrand); else fixBrand();
})();
