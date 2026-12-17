/* Lettering: bold, plain Roboto headlines, the same as the homepage and story page */
@import url("https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap");

:root{
  --ink:#181818; --red:#c8102e; --red-dark:#9e0c24; --gold:#b8860b;
  --paper:#ffffff; --page:#f7f7f6; --line:#e6e4e0; --muted:#6b6b68; --near-black:#1c1c1c;
  --serif:Roboto,Arial,Helvetica,system-ui,sans-serif;
  --logo:Georgia,"Times New Roman",serif;
  --shadow-sm:0 1px 3px rgba(20,20,20,.06), 0 1px 2px rgba(20,20,20,.04);
  --shadow-md:0 6px 20px rgba(20,20,20,.09), 0 2px 6px rgba(20,20,20,.05);
  --shadow-lift:0 12px 28px rgba(20,20,20,.14), 0 4px 10px rgba(20,20,20,.08);
  --ease:cubic-bezier(.2,.7,.3,1);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:Roboto,Arial,Helvetica,system-ui,sans-serif;background:var(--page);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased}
a{text-decoration:none;color:inherit}
img{max-width:100%;display:block}
.wrap{width:min(94%,1180px);margin:auto}
button{font:inherit;cursor:pointer;border:0;background:none}
:focus-visible{outline:2px solid var(--red);outline-offset:2px}

/* Utility bar */
.util-bar{background:var(--near-black);color:#b8b8b6;font-size:0.76rem;padding:7px 0}
.util-bar .wrap{display:flex;justify-content:space-between;align-items:center}
.util-bar a{color:#b8b8b6;transition:color .15s var(--ease)}
.util-bar a:hover{color:#fff}

/* Masthead — white, centered, drop-cap wordmark */
.masthead{background:var(--paper);padding:26px 0 0;box-shadow:0 1px 0 var(--line);position:relative;z-index:5}
.masthead .wrap{display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px}
.brand-title{font-family:var(--logo);font-weight:700;font-size:clamp(1.9rem,6vw,3rem);color:var(--ink);letter-spacing:0.2px;line-height:1;padding-bottom:10px;border-bottom:4px double var(--ink);display:inline-block}
.brand-title::first-letter{color:var(--red);font-size:1.35em}
.brand-title .gold{color:var(--red)}
.tagline{color:var(--muted);font-size:0.8rem;letter-spacing:0.5px;text-transform:uppercase}
.search-row{display:flex;border-radius:999px;overflow:hidden;max-width:520px;width:100%;margin:0 auto;box-shadow:var(--shadow-sm);border:1.5px solid var(--red)}
.search-row input{flex:1;border:0;padding:12px 18px;font-size:0.9rem;background:#fff}
.search-row input:focus{outline:none}
.search-row button{background:var(--red);color:#fff;font-weight:800;padding:0 22px;font-size:0.82rem;letter-spacing:0.4px;transition:background .15s var(--ease)}
.search-row button:hover{background:var(--red-dark)}

/* Nav tabs */
.tabs{display:flex;overflow-x:auto;background:var(--near-black);margin-top:20px;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tabs > :first-child{margin-left:auto}
.tabs > :last-child{margin-right:auto}
.tabs a,.tabs button{flex:0 0 auto;color:#e4e4e2;font-weight:700;font-size:0.82rem;letter-spacing:0.3px;padding:14px 19px;text-transform:capitalize;white-space:nowrap;transition:background .15s var(--ease),color .15s var(--ease);border-bottom:2px solid transparent}
.tabs a.active,.tabs button.active{background:rgba(200,16,46,.18);color:#fff;border-bottom-color:var(--red)}
.tabs a:not(.active):hover,.tabs button:not(.active):hover{background:rgba(255,255,255,.06)}

/* Hero / top stories grid */
.hero-section{padding:28px 0}
.hero-grid{display:grid;grid-template-columns:1fr;gap:18px}
.lead-story{position:relative;border-radius:4px;overflow:hidden;background:#000;min-height:340px;display:flex;align-items:flex-end;box-shadow:var(--shadow-md);transition:box-shadow .2s var(--ease)}
.lead-story:hover{box-shadow:var(--shadow-lift)}
.lead-story img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9}
.lead-story .overlay{position:relative;z-index:2;padding:24px;background:linear-gradient(transparent,rgba(0,0,0,.92) 55%);width:100%}
.lead-tag{display:inline-block;background:var(--red);color:#fff;font-weight:800;font-size:0.7rem;letter-spacing:0.3px;text-transform:uppercase;padding:4px 11px;border-radius:2px;margin-bottom:11px}
.lead-story h1{color:#fff;font-family:var(--serif);font-size:clamp(1.45rem,4.2vw,2.3rem);line-height:1.2;margin-bottom:9px}
.lead-story p{color:#dcdcd9;font-size:0.93rem;max-width:640px}
.lead-meta{color:#c9c9c6;font-size:0.78rem;margin-top:9px}

.secondary-list{display:grid;grid-template-columns:1fr;gap:12px}
.secondary-item{display:grid;grid-template-columns:96px 1fr;gap:13px;background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:11px;box-shadow:var(--shadow-sm);transition:box-shadow .2s var(--ease),transform .2s var(--ease)}
.secondary-item:hover{box-shadow:var(--shadow-md);transform:translateY(-1px)}
.secondary-item img{width:96px;height:68px;object-fit:cover;border-radius:3px}
.secondary-item .cat{color:var(--red);font-weight:800;font-size:0.68rem;text-transform:uppercase}
.secondary-item h3{font-family:var(--serif);font-size:0.96rem;line-height:1.3;margin:3px 0}
.secondary-item .meta{color:var(--muted);font-size:0.72rem}

/* Category sections */
.cat-section{padding:26px 0;border-top:1px solid var(--line)}
.cat-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:17px}
.cat-head .left{display:flex;align-items:center;gap:11px}
.cat-head .bar{width:5px;height:24px;background:var(--red);border-radius:2px}
.cat-head h2{font-family:var(--serif);font-size:1.32rem;text-transform:capitalize}
.cat-head a{color:var(--red);font-weight:700;font-size:0.82rem}
.card-grid{display:grid;grid-template-columns:1fr;gap:16px}
.story-card{background:var(--paper);border:1px solid var(--line);border-radius:4px;overflow:hidden;box-shadow:var(--shadow-sm);transition:box-shadow .2s var(--ease),transform .2s var(--ease)}
.story-card:hover{box-shadow:var(--shadow-md);transform:translateY(-2px)}
.story-card img{width:100%;height:156px;object-fit:cover}
.story-card .body{padding:14px}
.story-card .cat{color:var(--red);font-weight:800;font-size:0.68rem;text-transform:uppercase}
.story-card h3{font-family:var(--serif);font-size:1.02rem;line-height:1.32;margin:6px 0}
.story-card .meta{color:var(--muted);font-size:0.75rem}

.empty-state{border:1.5px dashed #d6d4cd;border-radius:6px;padding:32px 20px;text-align:center;color:var(--muted);background:#fbfbfa;font-size:0.9rem}

/* Article detail page */
.article-page{padding:32px 0;max-width:760px;margin:auto}
.article-page .cat{color:var(--red);font-weight:800;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.2px}
.article-page h1{font-family:var(--serif);font-size:clamp(1.6rem,4.5vw,2.4rem);line-height:1.2;margin:11px 0}
.article-page .meta{color:var(--muted);font-size:0.85rem;margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid var(--line)}
.article-page img.hero-img{width:100%;border-radius:4px;margin-bottom:22px;max-height:440px;object-fit:cover;box-shadow:var(--shadow-md)}
.article-body{font-size:1.06rem;line-height:1.8}
.article-body p{margin-bottom:19px}
.back-link{display:inline-block;margin-bottom:20px;color:var(--red);font-weight:700;font-size:0.88rem;transition:opacity .15s var(--ease)}
.back-link:hover{opacity:.7}

/* Like / share buttons */
.engage-row{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}
.engage-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--paper);border-radius:22px;padding:7px 15px;font-size:0.8rem;font-weight:700;color:#3d3d3a;box-shadow:var(--shadow-sm);transition:border-color .15s var(--ease),color .15s var(--ease),box-shadow .15s var(--ease),transform .1s var(--ease)}
.engage-btn:hover{border-color:var(--red);color:var(--red);box-shadow:var(--shadow-md)}
.engage-btn:active{transform:scale(.96)}
.engage-btn:disabled{cursor:default}
.engage-btn.liked{color:var(--red);border-color:var(--red);background:#fbebea}
.engage-btn svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2;flex-shrink:0}
.engage-btn.liked svg{fill:currentColor}
.article-page .engage-row{margin:26px 0;padding-top:22px;border-top:1px solid var(--line)}
.article-page .engage-btn{padding:10px 19px;font-size:0.9rem}

/* Comments */
.comments-section{margin-top:28px;padding-top:22px;border-top:1px solid var(--line)}
.comments-section h3{font-family:var(--serif);font-size:1.15rem;margin-bottom:14px}
.comment-form{display:flex;flex-direction:column;gap:9px;margin-bottom:20px}
.comment-form input,.comment-form textarea{padding:10px 12px;border:1px solid #d9d7d0;border-radius:4px;font:inherit;font-size:0.92rem;transition:border-color .15s var(--ease),box-shadow .15s var(--ease)}
.comment-form textarea{min-height:80px;resize:vertical}
.comment-form input:focus,.comment-form textarea:focus{outline:none;border-color:var(--red);box-shadow:0 0 0 3px rgba(200,16,46,.12)}
.comment-form button{align-self:flex-start}
.comment-item{padding:14px 0;border-bottom:1px solid var(--line)}
.comment-item:last-child{border-bottom:0}
.comment-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:4px}
.comment-head strong{font-size:0.9rem}
.comment-head .meta{color:var(--muted);font-size:0.75rem}
.comment-item p{font-size:0.92rem;line-height:1.55}

/* Newsletter */
.newsletter-form{display:flex;gap:10px;flex-wrap:wrap;max-width:440px}
.newsletter-form input{flex:1;min-width:180px;padding:11px 13px;border:0;border-radius:4px;font:inherit;font-size:0.92rem}
.newsletter-form button{background:var(--red);color:#fff;font-weight:800;padding:0 20px;border-radius:4px;transition:background .15s var(--ease)}
.newsletter-form button:hover{background:var(--red-dark)}
.newsletter-form button:disabled{opacity:.6}

/* Admin */
.admin-shell{max-width:640px;margin:36px auto;padding:0 16px}
.admin-card{background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:28px;box-shadow:var(--shadow-md)}
.admin-card h2{font-family:var(--serif);margin-bottom:17px}
.admin-card label{display:block;font-weight:700;font-size:0.85rem;margin:13px 0 6px}
.admin-card input,.admin-card textarea,.admin-card select{width:100%;padding:11px 13px;border:1px solid #d9d7d0;border-radius:4px;font:inherit;font-size:0.92rem;transition:border-color .15s var(--ease),box-shadow .15s var(--ease)}
.admin-card input:focus,.admin-card textarea:focus,.admin-card select:focus{outline:none;border-color:var(--red);box-shadow:0 0 0 3px rgba(200,16,46,.12)}
.admin-card textarea{min-height:180px;resize:vertical;font-family:inherit}
.admin-card .row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.admin-card button.primary{width:100%;background:var(--red);color:#fff;font-weight:800;padding:13px;border-radius:4px;margin-top:19px;transition:background .15s var(--ease)}
.admin-card button.primary:hover{background:var(--red-dark)}
.admin-card button.primary:disabled{opacity:.6}
.admin-status{margin-top:11px;font-size:0.85rem}
.admin-status.error{color:var(--red)}
.admin-status.ok{color:#1a7d3a}
.checkbox-row{display:flex;align-items:center;gap:8px;margin-top:15px}
.checkbox-row input{width:auto}
.admin-list{margin-top:28px}
.admin-list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:13px 15px;margin-bottom:9px;box-shadow:var(--shadow-sm)}
.admin-list-item h4{font-size:0.93rem}
.admin-list-item .meta{color:var(--muted);font-size:0.75rem}
.admin-list-item .actions{display:flex;gap:8px;flex-shrink:0}
.admin-list-item button{border:1px solid var(--line);padding:7px 11px;border-radius:4px;font-size:0.78rem;font-weight:700;transition:border-color .15s var(--ease)}
.admin-list-item button:hover{border-color:var(--red)}
.admin-list-item button.danger{color:var(--red);border-color:#f0c9c7}
.admin-list-item button.danger:hover{border-color:var(--red)}
.logout-link{color:var(--muted);font-size:0.85rem;float:right;transition:color .15s var(--ease)}
.logout-link:hover{color:var(--ink)}

/* Contact / about / footer */
.about-block{background:var(--near-black);color:#fff;border-radius:6px;padding:30px 26px;margin:26px 0;box-shadow:var(--shadow-md)}
.about-block h2{font-family:var(--serif);margin-bottom:9px}
.about-block p{color:#cfcfcc;font-size:0.95rem;max-width:640px}
footer{background:var(--near-black);color:#c7c7c4;padding:30px 0}
footer .brand-title{font-size:1.4rem;color:#fff;border-bottom:2px double #444}
footer .brand-title::first-letter{color:var(--red)}
footer p{margin-top:14px;max-width:520px;font-size:0.85rem}
.socials{display:flex;gap:9px;flex-wrap:wrap;margin-top:15px}
.social-btn{border:1px solid #3a3a37;color:#fff;padding:9px 15px;border-radius:4px;font-weight:700;font-size:0.8rem;transition:border-color .15s var(--ease),color .15s var(--ease)}
.social-btn:hover{border-color:var(--red);color:var(--red)}
.copyright{border-top:1px solid #2c2c29;margin-top:22px;padding-top:15px;font-size:0.76rem;color:#8d8d8a}

@media(min-width:820px){
  .hero-grid{grid-template-columns:1.6fr 1fr}
  .card-grid{grid-template-columns:repeat(3,1fr)}
}
@media(min-width:560px){
  .card-grid{grid-template-columns:repeat(2,1fr)}
}

/* ===== News front-page layout ===== */

/* Navigation: white bar, dark text, red underline on the current section */
.tabs{background:var(--paper);border-bottom:1px solid var(--line);margin-top:18px}
.tabs a,.tabs button{color:var(--ink);font-weight:700;padding:14px 16px;border-bottom:3px solid transparent}
.tabs a.active,.tabs button.active{background:none;color:var(--ink);border-bottom-color:var(--red)}
.tabs a:not(.active):hover,.tabs button:not(.active):hover{background:none;color:var(--red)}

/* Top stories area */
.hero-section{padding:22px 0}
.hero-grid{display:grid;grid-template-columns:1fr;gap:0}
.secondary-list{display:contents}

/* Lead story: picture on top, headline underneath */
.lead-story{display:block;position:static;background:none;box-shadow:none;border-radius:0;min-height:0;overflow:visible;padding-bottom:18px;margin-bottom:6px;border-bottom:1px solid var(--line)}
.lead-story:hover{box-shadow:none}
.lead-story img{position:static;inset:auto;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;opacity:1;border-radius:2px}
.lead-story .overlay{background:none;padding:14px 0 0}
.lead-story h1{color:var(--ink);font-size:clamp(1.5rem,5vw,2.1rem);line-height:1.2;margin-bottom:8px}
.lead-story p{color:var(--muted);font-size:0.98rem}
.lead-meta{color:var(--muted)}
.lead-story:hover h1{color:var(--red)}

/* Other top stories: headline list (phone) */
.secondary-item{display:grid;grid-template-columns:1fr 104px;gap:14px;background:none;border:0;border-bottom:1px solid var(--line);border-radius:0;box-shadow:none;padding:16px 0}
.secondary-item:hover{box-shadow:none;transform:none}
.secondary-item > :first-child{grid-column:2;grid-row:1}
.secondary-item > :last-child{grid-column:1;grid-row:1}
.secondary-item img{width:104px;height:78px;border-radius:2px;object-fit:cover}
.secondary-item h3{font-size:1.08rem;line-height:1.28}
.secondary-item:hover h3{color:var(--red)}

/* Story cards: flat and clean */
.story-card{background:none;border:0;border-radius:0;box-shadow:none}
.story-card:hover{box-shadow:none;transform:none}
.story-card:hover h3{color:var(--red)}
.story-card img{border-radius:2px}
.story-card .body{padding:12px 0}

/* Wide screens: three columns */
@media(min-width:820px){
  .hero-grid{grid-template-columns:1fr 1.9fr 1fr}
  .lead-story{grid-column:2;grid-row:1 / span 2;padding:0 24px;margin-bottom:0;border-bottom:0;border-left:1px solid var(--line);border-right:1px solid var(--line)}
  .secondary-item{display:block}
  .secondary-item > :first-child,.secondary-item > :last-child{grid-column:auto;grid-row:auto}
  .secondary-item img{width:100%;height:auto;aspect-ratio:3/2;margin-bottom:10px}
  .secondary-item:nth-child(1){grid-column:1;grid-row:1;padding-right:24px}
  .secondary-item:nth-child(2){grid-column:1;grid-row:2;padding-right:24px}
  .secondary-item:nth-child(3){grid-column:3;grid-row:1;padding-left:24px}
  .secondary-item:nth-child(4){grid-column:3;grid-row:2;padding-left:24px}
  .secondary-item:nth-child(n+3) img{display:none}
}

/* ===== Lettering: bold, plain sans headlines ===== */
.lead-story h1,.article-page h1{font-weight:700;letter-spacing:0;line-height:1.28}
.secondary-item h3,.story-card h3{font-weight:700;line-height:1.28;letter-spacing:0}
.secondary-item h3{font-size:1.08rem}
.story-card h3{font-size:1.08rem}
.cat-head h2{font-weight:800}
.comments-section h3,.admin-card h2,.about-block h2{font-weight:800}
.article-body{font-size:1.08rem;line-height:1.7}
.lead-story p{font-size:1rem;line-height:1.45;font-family:var(--font)}
