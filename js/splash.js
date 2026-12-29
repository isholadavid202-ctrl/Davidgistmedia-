/* DGM opening animation. Save as js/splash.js (replaces the old splash). */
(function () {
  var NAME = "DAVID GIST MEDIA", TAGLINE = "News \u2022 Stories \u2022 Live";
  /* Installed app only: skip in a normal browser tab */
  var inApp = window.navigator.standalone === true || (window.matchMedia && (matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches));
  if (!inApp) return;
  try { if (sessionStorage.getItem("dgmSplash")) return; sessionStorage.setItem("dgmSplash", "1"); } catch (e) {}
  var el = document.createElement("div");
  el.id = "dgm-splash";
  el.setAttribute("aria-label", NAME);
  el.innerHTML =
    '<style>' +
    '#dgm-splash{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,#3a0910 0,#12060a 60%);color:#fff;font-family:system-ui,sans-serif;text-align:center;transition:opacity .45s}' +
    '#dgm-splash svg{width:min(78vw,380px);overflow:visible}' +
    '#dgm-splash path{fill:#fff;fill-opacity:0;stroke:#fff;stroke-width:1.5;stroke-dasharray:1;stroke-dashoffset:1;animation:dLine 1.1s ease forwards,dFill .5s 1s ease forwards}' +
    '#dgm-splash path:nth-of-type(2){animation-delay:.15s,1.1s}#dgm-splash path:nth-of-type(3){animation-delay:.3s,1.2s}' +
    '#dgm-splash circle{fill:none;stroke:#e0142c;stroke-width:1.5;opacity:0;transform-origin:157px 65px;animation:dRing 1.8s ease-out forwards}' +
    '#dgm-splash circle+circle{animation-delay:.4s}' +
    '#dgm-splash rect{fill:#e0142c;transform-origin:20px 0;transform:scaleX(0);animation:dBar .5s 1.45s ease forwards}' +
    '#dgm-splash b{margin-top:22px;font-size:clamp(17px,5.4vw,26px);letter-spacing:.2em;opacity:0;animation:dUp .5s 1.65s forwards}' +
    '#dgm-splash span{margin-top:8px;font-size:14px;color:#f0b9c0;opacity:0;animation:dUp .5s 1.95s forwards}' +
    '@keyframes dLine{to{stroke-dashoffset:0}}@keyframes dFill{to{fill-opacity:1}}' +
    '@keyframes dRing{0%{opacity:.9;transform:scale(.2)}100%{opacity:0;transform:scale(2.2)}}' +
    '@keyframes dBar{to{transform:scaleX(1)}}@keyframes dUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}' +
    '@media(prefers-reduced-motion:reduce){#dgm-splash *{animation-duration:.01s!important;animation-delay:0s!important}#dgm-splash circle{display:none}}' +
    '</style>' +
    '<svg viewBox="0 0 315 130" aria-hidden="true"><circle cx="157" cy="65" r="90"/><circle cx="157" cy="65" r="90"/>' +
    '<path pathLength="1" fill-rule="evenodd" d="M20 30H60C88 30 101 45 101 65S88 100 60 100H20ZM42 48V82H58Q78 82 78 65T58 48Z"/>' +
    '<path pathLength="1" d="M199 46Q186 29 160 29C132 29 113 44 113 65S132 101 160 101Q186 101 201 90V60H158V76H180V82Q172 85 162 85C146 85 136 77 136 65S146 45 162 45Q176 45 183 56Z"/>' +
    '<path pathLength="1" d="M214 100V30H240L255 62L270 30H296V100H276V60L262 90H248L234 60V100Z"/>' +
    '<rect x="20" y="114" width="276" height="7"/></svg><b></b><span></span>';
  el.querySelector("b").textContent = NAME;
  el.querySelector("span").textContent = TAGLINE;
  function close() { el.style.opacity = "0"; setTimeout(function () { el.remove(); }, 460); }
  el.onclick = close;
  document.body.appendChild(el);
  setTimeout(close, 5500);
})();
