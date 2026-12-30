/* Slim "LIVE NOW" bar under the menu whenever a live video or live audio link is set. */
(function () {
  if (typeof supabaseClient === "undefined") return;
  if (/\/live(-audio)?\.html$/i.test(location.pathname)) return;
  var DISMISS = "dg_livebar_dismissed", bar = null, lastKey = "";
  async function setting(key) {
    try {
      var r = await supabaseClient.from("settings").select("value").eq("key", key).maybeSingle();
      return r && r.data && r.data.value ? String(r.data.value).trim() : "";
    } catch (e) { return ""; }
  }
  function build(video) {
    var b = document.createElement("div");
    b.id = "dg-livebar";
    b.setAttribute("style", "background:#c20f18;color:#fff;font-family:Roboto,system-ui,Arial,sans-serif");
    b.innerHTML = '<div style="max-width:980px;margin:0 auto;padding:9px 14px;display:flex;align-items:center;gap:12px">' +
      '<b style="background:#fff;color:#c20f18;padding:3px 8px;font-size:.72rem;letter-spacing:.06em">' + (video ? "LIVE NOW" : "LIVE AUDIO") + '</b>' +
      '<a href="' + (video ? "live.html" : "live-audio.html") + '" style="flex:1;min-width:0;color:#fff;text-decoration:none;font-weight:700;font-size:.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (video ? "David Gist Media is live. Tap to watch" : "David Gist Media is live on audio. Tap to listen") + '</a>' +
      '<button type="button" aria-label="Close" style="border:0;background:none;color:#fff;font-size:1.3rem;cursor:pointer;padding:2px 6px">&times;</button></div>';
    b.querySelector("button").addEventListener("click", function () {
      try { sessionStorage.setItem(DISMISS, lastKey); } catch (e) {}
      b.remove(); bar = null;
    });
    return b;
  }
  async function check() {
    var v = await setting("live_stream_url");
    var a = v ? "" : await setting("live_audio_url");
    var key = v ? "video:" + v : a ? "audio:" + a : "";
    lastKey = key;
    var dismissed = ""; try { dismissed = sessionStorage.getItem(DISMISS) || ""; } catch (e) {}
    if (!key || dismissed === key) { if (bar) { bar.remove(); bar = null; } return; }
    if (bar && bar.getAttribute("data-key") === key) return;
    if (bar) bar.remove();
    bar = build(!!v);
    bar.setAttribute("data-key", key);
    var nav = document.querySelector(".sp-nav");
    if (nav) nav.parentNode.insertBefore(bar, nav.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);
  }
  check();
  setInterval(check, 60000);
})();
