const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const canonical = require("./canonical");

const app = express();
const ROOT = __dirname;
const PORT = process.env.PORT || 3000;

let CONFIG = null;
function readConfig() {
  if (CONFIG) return CONFIG;
  let url = process.env.SUPABASE_URL;
  let key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    try {
      const txt = fs.readFileSync(path.join(ROOT, "js", "config.js"), "utf8");
      if (!url) {
        const m = txt.match(/https:\/\/[a-z0-9-]+\.supabase\.co/i);
        if (m) url = m[0];
      }
      if (!key) {
        const m = txt.match(/eyJ[\w-]+\.[\w-]+\.[\w-]+|sb_publishable_[\w-]+/);
        if (m) key = m[0];
      }
    } catch (e) {}
  }
  CONFIG = { url, key };
  return CONFIG;
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Date and time of upload in Nigeria time, for example: 10 Oct 2026, 8:15 PM
function fmtDate(d) {
  try {
    const t = new Date(d);
    if (isNaN(t.getTime())) return "";
    const day = t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" });
    const time = t.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Lagos" })
      .replace(/am|pm/i, (m) => m.toUpperCase());
    return day + ", " + time;
  } catch (e) {
    return "";
  }
}

function isoDate(d) {
  const t = new Date(d);
  return isNaN(t.getTime()) ? null : t.toISOString();
}

// Ask Supabase, but give up after 4 seconds so a slow answer can't freeze the page
async function sb(query) {
  const { url, key } = readConfig();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    const r = await fetch(`${url}/rest/v1/${query}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: ctrl.signal,
    });
    if (!r.ok) throw new Error("Supabase " + r.status);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}

// Keeps recent answers. With allowStale on, an old saved answer is served at once
// while a fresh one is fetched in the background. With it off, an old answer is never served.
const cache = {};
const pending = {};
async function cached(name, ttlMs, loader, allowStale = true) {
  const hit = cache[name];
  if (hit && Date.now() - hit.t < ttlMs) return hit.v;

  const refresh = () => {
    if (!pending[name]) {
      pending[name] = loader()
        .then((v) => {
          if (Object.keys(cache).length > 300) {
            for (const k in cache) delete cache[k];
          }
          cache[name] = { t: Date.now(), v };
          return v;
        })
        .finally(() => {
          delete pending[name];
        });
    }
    return pending[name];
  };

  if (hit && allowStale) {
    refresh().catch(() => {});
    return hit.v;
  }
  return refresh();
}

// Read each page file from disk only once
const TEMPLATES = {};
function template(name) {
  if (!TEMPLATES[name]) {
    TEMPLATES[name] = fs.readFileSync(path.join(ROOT, name), "utf8");
  }
  return TEMPLATES[name];
}

// Which page shows a story: Sport and Yoruba stories have their own section pages
function pageFor(category) {
  return category === "yoruba" ? "yoruba-article.html" : category === "sports" ? "sport-article.html" : "article.html";
}

function originOf(req) {
  return "https://" + req.get("host");
}

function ldJson(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

// Finds the YouTube video id inside a YouTube link, so its thumbnail can be used
function ytId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.indexOf("youtu.be") > -1) return u.pathname.slice(1);
    if (u.hostname.indexOf("youtube.com") > -1) {
      if (u.searchParams.get("v")) return u.searchParams.get("v");
      const m = u.pathname.match(/\/(shorts|embed)\/([\w-]+)/);
      if (m) return m[2];
    }
  } catch (e) {}
  return null;
}

// The homepage stories that are put into the page before the browser's scripts run.
// It uses the same layout as home.js, so the first screen already looks like your site.
function homeBlock(rows) {
  const href = (a) => `article.html?slug=${encodeURIComponent(a.slug)}`;
  const lead = rows.find((a) => a.featured) || rows[0];
  const others = rows.filter((a) => a.slug !== lead.slug);
  const secondary = others.slice(0, 4);
  const more = others.slice(4);

  const leadHtml =
    `<a class="lead-story" href="${href(lead)}">` +
    (lead.image_url ? `<img src="${esc(lead.image_url)}" alt="" fetchpriority="high" decoding="async">` : "") +
    `<div class="overlay">` +
    `<span class="lead-tag">${esc(lead.category)}</span>` +
    `<h1>${esc(lead.title)}</h1>` +
    `<p>${esc(lead.excerpt || "")}</p>` +
    `<div class="lead-meta">${esc(lead.author || "Davidgistmedia")} · ${esc(fmtDate(lead.published_at))}</div>` +
    `</div></a>`;

  const secondaryHtml = secondary
    .map(
      (a) =>
        `<a class="secondary-item" href="${href(a)}">` +
        (a.image_url
          ? `<img src="${esc(a.image_url)}" alt="" loading="lazy" decoding="async">`
          : `<div style="background:#eee;border-radius:4px"></div>`) +
        `<div>` +
        `<div class="cat">${esc(a.category)}</div>` +
        `<h3>${esc(a.title)}</h3>` +
        `<div class="meta">${esc(fmtDate(a.published_at))}</div>` +
        `</div></a>`
    )
    .join("");

  const moreHtml = more.length
    ? `<nav class="ssr-more" aria-label="More stories"><ul>` +
      more.map((a) => `<li><a href="${href(a)}">${esc(a.title)}</a></li>`).join("") +
      `</ul></nav>`
    : "";

  const style =
    `<style>.ssr-more{margin-top:8px}.ssr-more ul{list-style:none;margin:0;padding:0}` +
    `.ssr-more li{padding:12px 0;border-bottom:1px solid var(--line)}` +
    `.ssr-more a{font-family:var(--serif);font-size:1.06rem;line-height:1.28}</style>`;

  return (
    `<div class="hero-grid">${leadHtml}<div class="secondary-list">${secondaryHtml}</div></div>` +
    moreHtml +
    style
  );
}

app.use((req, res, next) => {
  if (/^\/(server\.js|canonical\.js|package(-lock)?\.json|node_modules)/i.test(req.path)) {
    return res.status(404).end();
  }
  next();
});

// One correct canonical tag on every page, and one clean address for every page
// (see canonical.js: /index.html -> /, /about -> /about.html, utm_ and other tracking removed, http -> https)
app.use(canonical(ROOT));

// ---------- News alerts (push notifications) ----------
// Needs these settings in Render (Environment): VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, SUPABASE_SERVICE_KEY
const PUSH_TOPICS = ["main", "sports", "yoruba"];
const PUSH_HOSTS = /(^|\.)(googleapis\.com|mozilla\.com|push\.apple\.com|notify\.windows\.com|windows\.com)$/i;
const notifiedSlugs = new Set();

function pushReady() {
  return !!(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY && process.env.SUPABASE_SERVICE_KEY);
}
function b64u(buf) {
  return Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function vapidHeader(endpoint) {
  const pub = process.env.VAPID_PUBLIC_KEY;
  const raw = Buffer.from(pub.replace(/-/g, "+").replace(/_/g, "/"), "base64");
  const key = crypto.createPrivateKey({
    key: { kty: "EC", crv: "P-256", x: b64u(raw.subarray(1, 33)), y: b64u(raw.subarray(33, 65)), d: process.env.VAPID_PRIVATE_KEY },
    format: "jwk",
  });
  const head = b64u(JSON.stringify({ typ: "JWT", alg: "ES256" }));
  const body = b64u(JSON.stringify({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: process.env.VAPID_SUBJECT || "mailto:admin@davidgistmedia.onrender.com",
  }));
  const sig = crypto.sign("sha256", Buffer.from(head + "." + body), { key, dsaEncoding: "ieee-p1363" });
  return "vapid t=" + head + "." + body + "." + b64u(sig) + ", k=" + pub;
}
function topicFor(category) {
  return category === "sports" ? "sports" : category === "yoruba" ? "yoruba" : "main";
}
async function sbService(pathAndQuery, opts) {
  const { url } = readConfig();
  const key = process.env.SUPABASE_SERVICE_KEY;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    return await fetch(`${url}/rest/v1/${pathAndQuery}`, Object.assign({}, opts, {
      headers: Object.assign({ apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, (opts && opts.headers) || {}),
      signal: ctrl.signal,
    }));
  } finally {
    clearTimeout(timer);
  }
}
// Checks that the person sending an alert is signed in as admin or staff
async function staffFromToken(token) {
  const { url, key } = readConfig();
  const h = { apikey: key, Authorization: "Bearer " + token };
  const u = await fetch(`${url}/auth/v1/user`, { headers: h });
  if (!u.ok) return null;
  const user = await u.json();
  if (!user || !user.id) return null;
  const r = await fetch(`${url}/rest/v1/staff_roles?select=role&user_id=eq.${encodeURIComponent(user.id)}`, { headers: h });
  const rows = r.ok ? await r.json() : [];
  return rows[0] && (rows[0].role === "admin" || rows[0].role === "staff") ? user : null;
}
// An empty "wake up" message: the phone then asks /api/push/latest for the story to show
async function pushOne(endpoint) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { Authorization: vapidHeader(endpoint), TTL: "86400", Urgency: "high" },
      body: "",
      signal: ctrl.signal,
    });
    return r.status;
  } catch (e) {
    return 0;
  } finally {
    clearTimeout(timer);
  }
}

app.use("/api/push", express.json({ limit: "10kb" }));

app.get("/api/push/key", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ key: pushReady() ? process.env.VAPID_PUBLIC_KEY : "" });
});

app.post("/api/push/subscribe", async (req, res) => {
  try {
    if (!pushReady()) return res.status(503).json({ error: "alerts are not set up" });
    const endpoint = String((req.body && req.body.endpoint) || "");
    const topic = PUSH_TOPICS.includes(req.body && req.body.topic) ? req.body.topic : "main";
    let host;
    try {
      const u = new URL(endpoint);
      if (u.protocol !== "https:" || endpoint.length > 1000) throw new Error("bad");
      host = u.hostname;
    } catch (e) {
      return res.status(400).json({ error: "bad endpoint" });
    }
    if (!PUSH_HOSTS.test(host)) return res.status(400).json({ error: "unsupported browser" });
    const r = await sbService("push_subscriptions?on_conflict=endpoint", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ endpoint, topic }),
    });
    res.status(r.ok ? 200 : 500).json({ ok: r.ok });
  } catch (e) {
    console.error("Subscribe failed:", e.message);
    res.status(500).json({ error: "failed" });
  }
});

// The newest story for a section: the phone shows this when an alert arrives
app.get("/api/push/latest", async (req, res) => {
  const topic = PUSH_TOPICS.includes(req.query.topic) ? req.query.topic : "main";
  try {
    const filter = topic === "sports" ? "&category=eq.sports" : topic === "yoruba" ? "&category=eq.yoruba" : "&category=not.in.(sports,yoruba)";
    const rows = await sb(`articles?select=title,slug,excerpt,image_url,category${filter}&order=published_at.desc&limit=1`);
    const a = Array.isArray(rows) ? rows[0] : null;
    res.set("Cache-Control", "no-store");
    if (!a) return res.json({});
    const origin = originOf(req);
    let img = a.image_url || "";
    if (img && !/^https?:\/\//i.test(img)) img = origin + "/" + img.replace(/^\/+/, "");
    res.json({
      title: a.title,
      body: String(a.excerpt || "").slice(0, 140),
      url: "/" + pageFor(a.category) + "?slug=" + encodeURIComponent(a.slug),
      image: img || undefined,
    });
  } catch (e) {
    res.json({});
  }
});

// Called by the admin and staff pages right after a new story is published
app.post("/api/push/notify", async (req, res) => {
  try {
    if (!pushReady()) return res.status(503).json({ error: "alerts are not set up" });
    const token = (req.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const slug = String((req.body && req.body.slug) || "").slice(0, 200);
    if (!token || !slug) return res.status(400).json({ error: "bad request" });
    const user = await staffFromToken(token);
    if (!user) return res.status(403).json({ error: "not allowed" });
    if (notifiedSlugs.has(slug)) return res.json({ sent: 0, skipped: "already sent" });

    const rows = await sb(`articles?slug=eq.${encodeURIComponent(slug)}&select=category,published_at&limit=1`);
    const a = Array.isArray(rows) ? rows[0] : null;
    if (!a) return res.status(404).json({ error: "story not found" });
    // only brand-new stories, so editing an old one never alerts everybody
    if (Date.now() - new Date(a.published_at).getTime() > 30 * 60 * 1000) return res.json({ sent: 0, skipped: "not new" });
    notifiedSlugs.add(slug);
    if (notifiedSlugs.size > 500) notifiedSlugs.clear();

    const topic = topicFor(a.category);
    const r = await sbService(`push_subscriptions?select=endpoint&topic=eq.${topic}&limit=10000`);
    const subs = r.ok ? await r.json() : [];
    let sent = 0;
    const gone = [];
    for (let i = 0; i < subs.length; i += 25) {
      const batch = subs.slice(i, i + 25);
      const codes = await Promise.all(batch.map((s) => pushOne(s.endpoint)));
      codes.forEach((c, k) => {
        if (c >= 200 && c < 300) sent++;
        else if (c === 404 || c === 410) gone.push(batch[k].endpoint);
      });
    }
    for (const e of gone) {
      sbService(`push_subscriptions?endpoint=eq.${encodeURIComponent(e)}`, { method: "DELETE" }).catch(() => {});
    }
    res.json({ sent, removed: gone.length, total: subs.length });
  } catch (e) {
    console.error("Notify failed:", e.message);
    res.status(500).json({ error: "failed" });
  }
});

app.get("/robots.txt", (req, res) => {
  const o = originOf(req);
  res
    .type("text/plain")
    .send(
      `User-agent: *\nAllow: /\nDisallow: /admin.html\n\n` +
        `Sitemap: ${o}/sitemap.xml\nSitemap: ${o}/news-sitemap.xml\n`
    );
});

app.get("/sitemap.xml", async (req, res) => {
  const origin = originOf(req);
  try {
    const rows = await cached("sitemap", 10 * 60 * 1000, () =>
      sb("articles?select=slug,category,published_at,updated_at&order=published_at.desc&limit=1000")
    );
    const urls = [];
    const pages = ["", "sport.html", "yoruba.html", "about.html", "contact.html", "editorial-policy.html", "privacy-policy.html", "terms.html"];
    pages.forEach((p) => {
      if (p === "" || fs.existsSync(path.join(ROOT, p))) {
        urls.push(`<url><loc>${esc(origin + "/" + p)}</loc></url>`);
      }
    });
    (Array.isArray(rows) ? rows : []).forEach((a) => {
      if (!a.slug) return;
      const last = isoDate(a.updated_at || a.published_at);
      urls.push(
        `<url><loc>${esc(origin + "/" + pageFor(a.category) + "?slug=" + encodeURIComponent(a.slug))}</loc>` +
          (last ? `<lastmod>${last}</lastmod>` : "") +
          `</url>`
      );
    });
    res
      .type("application/xml")
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`);
  } catch (e) {
    console.error("Sitemap failed:", e.message);
    res.status(500).type("text/plain").send("Sitemap unavailable");
  }
});

app.get("/news-sitemap.xml", async (req, res) => {
  const origin = originOf(req);
  try {
    const rows = await cached("newsmap", 5 * 60 * 1000, () => {
      const since = new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString();
      return sb(
        `articles?select=title,slug,category,published_at` +
          `&published_at=gte.${encodeURIComponent(since)}` +
          `&order=published_at.desc&limit=1000`
      );
    });
    const items = [];
    (Array.isArray(rows) ? rows : []).forEach((a) => {
      const pub = isoDate(a.published_at);
      if (!a.slug || !a.title || !pub) return;
      items.push(
        `<url>` +
          `<loc>${esc(origin + "/" + pageFor(a.category) + "?slug=" + encodeURIComponent(a.slug))}</loc>` +
          `<news:news>` +
          `<news:publication><news:name>Davidgistmedia</news:name><news:language>en</news:language></news:publication>` +
          `<news:publication_date>${pub}</news:publication_date>` +
          `<news:title>${esc(a.title)}</news:title>` +
          `</news:news>` +
          `</url>`
      );
    });
    res
      .type("application/xml")
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n` +
          `${items.join("\n")}\n</urlset>`
      );
  } catch (e) {
    console.error("News sitemap failed:", e.message);
    res.status(500).type("text/plain").send("News sitemap unavailable");
  }
});

app.get(["/", "/index.html"], async (req, res) => {
  let html = template("index.html");
  try {
    const rows = await cached("home", 60 * 1000, () =>
      sb(
        "articles?select=title,slug,excerpt,image_url,category,author,published_at,featured" +
          "&category=not.in.(sports,yoruba)&order=published_at.desc&limit=20"
      )
    );
    if (Array.isArray(rows) && rows.length) {
      const block = homeBlock(rows);
      html = html.replace(
        /(<section[^>]*id="hero-section"[^>]*>)\s*(<\/section>)/i,
        (m, open, close) => open + block + close
      );
    }
  } catch (e) {
    console.error("Home render failed:", e.message);
  }
  res.set("Cache-Control", "no-cache");
  res.type("html").send(html);
});

app.get(["/article.html", "/article"], async (req, res) => {
  let html = template("article.html");
  const slug = req.query.slug ? String(req.query.slug).slice(0, 200) : "";
  let status = 200;

  if (slug) {
    try {
      const rows = await cached("a:" + slug, 60 * 1000, () =>
        sb(
          `articles?slug=eq.${encodeURIComponent(slug)}` +
            `&select=title,excerpt,image_url,author,category,content,published_at,updated_at&limit=1`
        ),
        false
      );
      const a = Array.isArray(rows) ? rows[0] : null;

      if (Array.isArray(rows) && !a) {
        status = 404;
      }

      // Sport and Yoruba stories belong to their own sections: one permanent address for each story
      if (a && (a.category === "yoruba" || a.category === "sports")) {
        const section = a.category === "yoruba" ? "/yoruba-article.html" : "/sport-article.html";
        return res.redirect(301, section + "?slug=" + encodeURIComponent(slug));
      }

      if (a) {
        const origin = originOf(req);
        const pageUrl = `${origin}/article.html?slug=${encodeURIComponent(slug)}`;
        const title = a.title || "Davidgistmedia";
        const author = a.author || "Davidgistmedia";
        const plain = String(a.content || "").replace(/\s+/g, " ").trim();
        const desc = a.excerpt || (plain ? plain.slice(0, 160) : "Read the full story on Davidgistmedia.");
        let img = a.image_url || "";
        if (img && !/^https?:\/\//i.test(img)) {
          img = origin + "/" + img.replace(/^\/+/, "");
        }

        const ld = {
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: title.slice(0, 110),
          description: desc,
          mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
          image: img ? [img] : undefined,
          datePublished: isoDate(a.published_at) || undefined,
          dateModified: isoDate(a.updated_at || a.published_at) || undefined,
          author: {
            "@type": "Person",
            name: author,
            url: `${origin}/author.html?name=${encodeURIComponent(author)}`,
          },
          publisher: {
            "@type": "Organization",
            name: "Davidgistmedia",
            url: origin + "/",
            logo: { "@type": "ImageObject", url: origin + "/favicon.png" },
          },
        };

        const tags = `
  <link rel="canonical" href="${esc(pageUrl)}">
  <meta name="description" content="${esc(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Davidgistmedia">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(pageUrl)}">
  ${img ? `<meta property="og:image" content="${esc(img)}">` : ""}
  <meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  ${img ? `<meta name="twitter:image" content="${esc(img)}">` : ""}
  <style>.ssr-body{font-size:1.06rem;line-height:1.8}.ssr-body p{margin-bottom:19px}</style>
  <script type="application/ld+json">${ldJson(ld)}</script>
`;
        html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, () => `<title id="page-title">${esc(title)} | Davidgistmedia</title>`);
        html = html.replace("</head>", () => tags + "</head>");

        const paragraphs = String(a.content || "")
          .split(/\n+/)
          .filter((p) => p.trim())
          .map((p) => `<p>${esc(p)}</p>`)
          .join("");

        // Same order as the finished page: category, headline, photo, then the author line
        const ssr =
          `<div class="ssr-article">` +
          `<a href="index.html" class="back-link">&larr; Back to home</a>` +
          `<div class="cat">${esc(a.category)}</div>` +
          `<h1>${esc(title)}</h1>` +
          (img ? `<img class="hero-img" src="${esc(img)}" alt="${esc(title)}">` : "") +
          `<div class="meta byline">` +
          `<div class="byline-author">By ${esc(author)}</div>` +
          `<div class="byline-info"><time>${esc(fmtDate(a.published_at))}</time></div>` +
          `</div>` +
          `<div class="ssr-body">${paragraphs}</div>` +
          `</div>`;
        html = html.replace(/(<main[^>]*id="article-root"[^>]*>)[\s\S]*?(<\/main>)/i, (m, open, close) => open + ssr + close);
      }
    } catch (e) {
      console.error("Article render failed:", e.message);
    }
  }

  res.set("Cache-Control", "no-cache");
  res.status(status).type("html").send(html);
});

// Video share links look like /videos.html?v=ID. This adds the video's title and
// picture to the page so WhatsApp, Facebook and X show a preview card.
app.get(["/videos.html", "/videos"], async (req, res) => {
  let html = template("videos.html");
  const id = req.query.v ? String(req.query.v).slice(0, 100) : "";

  if (id) {
    try {
      const rows = await cached("v:" + id, 60 * 1000, () =>
        sb(
          `videos?id=eq.${encodeURIComponent(id)}&published=eq.true` +
            `&select=id,title,kind,video_url,thumbnail_url&limit=1`
        ),
        false
      );
      const v = Array.isArray(rows) ? rows[0] : null;

      if (v) {
        const origin = originOf(req);
        const pageUrl = `${origin}/videos.html?v=${encodeURIComponent(id)}`;
        const title = v.title || "Davidgistmedia Video";
        const desc =
          v.kind === "short"
            ? "Watch this short video on Davidgistmedia."
            : "Watch this video on Davidgistmedia.";

        // Use the saved thumbnail first. If there is none, use the YouTube picture.
        let img = v.thumbnail_url || "";
        if (!img) {
          const yt = ytId(v.video_url);
          if (yt) img = "https://img.youtube.com/vi/" + encodeURIComponent(yt) + "/hqdefault.jpg";
        }
        // Last choice: the site icon, so the preview is never empty
        if (!img) img = origin + "/apple-touch-icon.png";
        if (img && !/^https?:\/\//i.test(img)) {
          img = origin + "/" + img.replace(/^\/+/, "");
        }

        // No canonical tag here: canonical.js adds the one correct tag (the main Videos page) to every Videos address
        const tags = `
  <meta name="description" content="${esc(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Davidgistmedia">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(pageUrl)}">
  ${img ? `<meta property="og:image" content="${esc(img)}">` : ""}
  <meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  ${img ? `<meta name="twitter:image" content="${esc(img)}">` : ""}
`;
        html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, () => `<title>${esc(title)} | Davidgistmedia</title>`);
        html = html.replace("</head>", () => tags + "</head>");
      }
    } catch (e) {
      console.error("Video render failed:", e.message);
    }
  }

  res.set("Cache-Control", "no-cache");
  res.type("html").send(html);
});

// Link previews for the Sport and Yoruba story pages (sport-article.html and yoruba-article.html).
// WhatsApp, Facebook and X do not run scripts, so the title, picture and summary are put into
// the page here, the same way as for article.html. The story itself is still drawn by the page.
function sectionArticleRoute(fileName, siteName, locale) {
  return async (req, res) => {
    let html = template(fileName);
    const slug = req.query.slug ? String(req.query.slug).slice(0, 200) : "";
    let status = 200;

    if (slug) {
      try {
        const rows = await cached("a:" + slug, 60 * 1000, () =>
          sb(
            `articles?slug=eq.${encodeURIComponent(slug)}` +
              `&select=title,excerpt,image_url,author,category,content,published_at,updated_at&limit=1`
          ),
          false
        );
        const a = Array.isArray(rows) ? rows[0] : null;

        if (Array.isArray(rows) && !a) {
          status = 404;
        }

        // A story that belongs to another section has ONE permanent address: send this copy there
        if (a && pageFor(a.category) !== fileName) {
          return res.redirect(301, "/" + pageFor(a.category) + "?slug=" + encodeURIComponent(slug));
        }

        if (a) {
          const origin = originOf(req);
          const pageUrl = `${origin}/${fileName}?slug=${encodeURIComponent(slug)}`;
          const title = a.title || siteName;
          const shareTitle = title + " | " + siteName;
          const author = a.author || "Davidgistmedia";
          const plain = String(a.content || "").replace(/\s+/g, " ").trim();
          const desc = a.excerpt || (plain ? plain.slice(0, 160) : "Read the full story on " + siteName + ".");
          let img = a.image_url || "";
          if (img && !/^https?:\/\//i.test(img)) {
            img = origin + "/" + img.replace(/^\/+/, "");
          }

          const ld = {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: title.slice(0, 110),
            description: desc,
            mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
            image: img ? [img] : undefined,
            datePublished: isoDate(a.published_at) || undefined,
            dateModified: isoDate(a.updated_at || a.published_at) || undefined,
            author: {
              "@type": "Person",
              name: author,
              url: `${origin}/author.html?name=${encodeURIComponent(author)}`,
            },
            publisher: {
              "@type": "Organization",
              name: "Davidgistmedia",
              url: origin + "/",
              logo: { "@type": "ImageObject", url: origin + "/favicon.png" },
            },
          };

          const tags = `
  <link rel="canonical" href="${esc(pageUrl)}">
  <meta name="description" content="${esc(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${esc(siteName)}">
  ${locale ? `<meta property="og:locale" content="${esc(locale)}">` : ""}
  <meta property="og:title" content="${esc(shareTitle)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(pageUrl)}">
  ${img ? `<meta property="og:image" content="${esc(img)}">` : ""}
  <meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">
  <meta name="twitter:title" content="${esc(shareTitle)}">
  <meta name="twitter:description" content="${esc(desc)}">
  ${img ? `<meta name="twitter:image" content="${esc(img)}">` : ""}
  <script type="application/ld+json">${ldJson(ld)}</script>
`;
          html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, () => `<title>${esc(title)} | ${esc(siteName)}</title>`);
          html = html.replace("</head>", () => tags + "</head>");
        }
      } catch (e) {
        console.error(fileName + " render failed:", e.message);
      }
    }

    res.set("Cache-Control", "no-cache");
    res.status(status).type("html").send(html);
  };
}

app.get(["/yoruba-article.html", "/yoruba-article"], sectionArticleRoute("yoruba-article.html", "Davidgistmedia Yorùbá", "yo_NG"));
app.get(["/sport-article.html", "/sport-article"], sectionArticleRoute("sport-article.html", "Davidgistmedia Sports", "en_NG"));

app.use("/.well-known", express.static(path.join(__dirname, ".well-known"), { dotfiles: "allow" }));
app.use(express.static(ROOT, { extensions: ["html"] }));

app.listen(PORT, () => console.log("Davidgistmedia running on port " + PORT));
