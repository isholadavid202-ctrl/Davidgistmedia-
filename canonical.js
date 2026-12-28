/* David Gist Media - canonical tags and duplicate-URL fixes for the whole site.
   Used by server.js:  app.use(canonical(ROOT));
   What it does for every page:
   1. Adds exactly ONE <link rel="canonical"> (absolute https URL) inside <head>, and removes any other canonical tag.
   2. Sends duplicate addresses to the one clean address with a permanent (301) redirect:
        /index.html and /index      -> /
        /about  (no .html)          -> /about.html
        /about.html/ (slash at end) -> /about.html
        ?utm_..., ?fbclid, ?gclid ... are removed
        http://                     -> https://
   3. Search pages, tag pages, page numbers and other parameters all point to the main page. The only
      parameters kept are the ones that say WHICH story, episode or author the page is (slug, id, name). */
const fs = require("fs");
const path = require("path");

module.exports = function canonical(ROOT, opts) {
  opts = opts || {};
  const ORIGIN = String(opts.origin || process.env.SITE_ORIGIN || "https://davidgistmedia.onrender.com").replace(/\/+$/, "");

  // pages where one parameter decides which content is shown (so it must stay in the canonical address)
  const KEEP = {
    "/article.html": ["slug"],
    "/sport-article.html": ["slug"],
    "/yoruba-article.html": ["slug"],
    "/podcast.html": ["id"],
    "/author.html": ["name"],
  };
  // addresses that other code in server.js builds and sends itself
  const DYNAMIC = new Set(["/", "/article.html", "/videos.html", "/sport-article.html", "/yoruba-article.html"]);
  // tracking / sharing parameters that never change the page
  const DROP = /^(utm_.*|fbclid|gclid|gbraid|wbraid|dclid|msclkid|yclid|igshid|mc_cid|mc_eid|ref|ref_src|_ga|_gl|twclid|ttclid|srsltid)$/i;

  function canonicalFor(page, params) {
    const keep = KEEP[page];
    let qs = "";
    if (keep) {
      const parts = [];
      keep.forEach(function (k) {
        const v = params.get(k);
        if (v) parts.push(k + "=" + encodeURIComponent(v));
      });
      if (parts.length) qs = "?" + parts.join("&");
    }
    return ORIGIN + page + qs;
  }

  // removes every canonical tag that is already in the page and puts one correct tag at the end of <head>
  function setCanonical(html, url) {
    const cleaned = html.replace(/<link\b[^>]*\brel\s*=\s*["']?canonical["']?[^>]*>\s*/gi, "");
    if (!/<\/head>/i.test(cleaned)) return cleaned;
    const tag = '  <link rel="canonical" href="' + url + '">\n';
    return cleaned.replace(/<\/head>/i, function () { return tag + "</head>"; });
  }

  function middleware(req, res, next) {
    if (req.method !== "GET" && req.method !== "HEAD") return next();

    let u, pathname;
    try {
      u = new URL(req.originalUrl, ORIGIN);
      pathname = decodeURIComponent(u.pathname);
    } catch (e) { return next(); }

    // files, scripts, the API and similar are not pages
    if (/^\/(api|js|css|\.well-known)(\/|$)/i.test(pathname)) return next();
    if (pathname.indexOf("..") > -1) return next();

    // ----- find the one clean address of this page -----
    let target = pathname;
    if (target.length > 1) target = target.replace(/\/+$/, "") || "/";   // no slash at the end
    const last = target.split("/").pop();
    const hasExt = last.indexOf(".") > -1;
    if (hasExt && !/\.html$/i.test(last)) return next();                  // pictures, scripts, xml, txt ... are not pages
    if (target !== "/" && !hasExt) {
      if (fs.existsSync(path.join(ROOT, target + ".html"))) target = target + ".html";
      else return next();
    }
    if (/^\/index(\.html)?$/i.test(target)) target = "/";

    let dropped = false;
    const keepParams = new URLSearchParams();
    u.searchParams.forEach(function (v, k) {
      if (DROP.test(k)) dropped = true; else keepParams.append(k, v);
    });
    const qs = keepParams.toString();

    // ----- one permanent redirect to the clean address -----
    // only redirect when the host (Render) says the visitor really came in over plain http
    const proto = String(req.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase();
    if (target !== pathname || dropped || proto === "http") {
      const loc = encodeURI(target) + (qs ? "?" + qs : "");
      return res.redirect(301, proto === "http" ? "https://" + req.get("host") + loc : loc);
    }

    // ----- add the canonical tag to whatever HTML this request sends -----
    const url = canonicalFor(target, u.searchParams);
    const send = res.send.bind(res);
    res.send = function (body) {
      if (typeof body === "string" && /<\/head>/i.test(body)) body = setCanonical(body, url);
      return send(body);
    };

    // pages that server.js builds itself (home, stories, videos) go on to their own route
    if (target === "/" || DYNAMIC.has(target)) return next();

    // every other page (about, contact, live, sport, yoruba, podcasts ...) is read here so the tag can be added
    const file = path.join(ROOT, target);
    if (file.indexOf(path.resolve(ROOT)) !== 0) return next();
    fs.readFile(file, "utf8", function (err, html) {
      if (err) return next();
      res.set("Cache-Control", "no-cache");
      res.type("html").send(html);
    });
  }

  middleware.setCanonical = setCanonical;
  middleware.canonicalFor = canonicalFor;
  return middleware;
};
