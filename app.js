(function () {
  'use strict';
  var P = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var byId = function (list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; };
  var caseOf = function (id) { return byId(P.cases, id); };
  var areaOf = function (id) { return byId(P.areas, id); };
  var assetOf = function (id) { return byId(P.assets, id); };
  var resumeOf = function (id) { return byId(P.resumes, id); };
  var fmtDate = function (iso) { var d = new Date(iso + 'T12:00:00'); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
  var NAV = [['overview', 'Overview']].concat(P.areas.map(function (a) { return [a.id, a.nav]; })).concat([['samples', 'Work samples'], ['career', 'Career history'], ['resumes', 'Résumés'], ['contact', 'Contact']]);
  var state = { filter: 'All', query: '' };
  var FOCUS_ALIAS = { gtm: 'gtm', product: 'gtm', ops: 'ops', partnerships: 'partnerships', sales: 'sales', exec: 'sales' };
  var featuredResume = P.resumes.filter(function (r) { return r.featured; })[0] || P.resumes[0];

  function chips(list) { return '<ul class="chips">' + list.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>'; }
  function caseCard(c, compact) {
    var a = areaOf(c.area);
    return '<article class="card case-card"><p class="eyebrow">' + esc(a ? a.nav : '') + '</p><h3><a href="#case-' + esc(c.id) + '">' + esc(c.title) + '</a></h3>' +
      (compact ? '' : '<p class="muted">' + esc(c.summary) + '</p>') +
      '<p class="lead-outcome">' + esc(c.outcomes[0]) + '</p><a class="more" href="#case-' + esc(c.id) + '">Read the case study</a>' + deepLink(c) + '</article>';
  }
  function deepLink(c) { return c.deepDive ? '<a class="deep-link" href="#case-' + esc(c.id) + '/' + esc(c.deepDive.id) + '">' + esc(c.deepDive.title) + '</a>' : ''; }
  function exampleHtml(x) {
    return '<article class="card example" id="' + esc(x.id) + '"><span class="eyebrow">' + esc(x.eyebrow) + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.body) + '</p>' +
      (x.standard ? '<div class="standard"><span class="eyebrow">45-day expectations per rep</span><ul>' + x.standard.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ul></div>' : '') + '</article>';
  }
  function deepDiveHtml(c) {
    var d = c.deepDive, f = d.funnel, k = d.compare;
    var finding = function (x) { return '<h3>' + esc(x.heading) + '</h3><p>' + esc(x.body) + '</p>'; };
    var funnel = '<figure class="viz" aria-label="' + esc(f.title) + '"><div class="viz-head"><strong>' + esc(f.title) + '</strong><span class="small">' + esc(f.period) + '</span></div><ol class="steps">' +
      f.steps.map(function (s) {
        return '<li class="step' + (s.hot ? ' hot' : '') + '"><div class="step-top"><span class="step-name">' + esc(s.label) + '</span><span class="step-n">' + esc(s.n) + '</span></div>' +
          (s.rate != null ? '<div class="rate"><div class="track"><i style="width:' + s.rate + '%"></i></div><span class="rate-v">' + esc(s.rateLabel) + '</span></div>' + (s.hot ? '<span class="flag">Biggest drop-off</span>' : '') : '<p class="small">Starting volume</p>') + '</li>';
      }).join('') + '</ol>' +
      (f.modeled ? '<div class="modeled"><span class="badge">Modeled scenario</span><p class="modeled-n"><b>' + esc(f.modeledValue) + '</b> ' + esc(f.modeledLabel) + '</p><p class="small">' + esc(f.modeled) + '</p></div>' : '') +
      '<figcaption>' + esc(f.caption) + '</figcaption></figure>';
    var compare = '<figure class="viz" aria-label="' + esc(k.title) + '"><div class="viz-head"><span class="badge">' + esc(k.badge) + '</span><strong>' + esc(k.title) + '</strong><span class="small">' + esc(k.note) + '</span></div><div class="cmp">' +
      k.groups.map(function (g) {
        return '<div class="grp g-' + esc(g.key) + '"><p class="grp-h"><b>' + esc(g.action) + '</b><span>' + esc(g.why) + '</span></p><div class="crow"><div class="ctrack"><i style="width:' + g.bar + '%"></i></div><span class="cval">' + esc(g.count) + '</span></div></div>';
      }).join('') + '</div><figcaption>' + esc(k.caption) + '</figcaption></figure>';
    return '<section class="deep" id="' + esc(d.id) + '" aria-labelledby="dd-title"><span class="eyebrow">' + esc(d.kicker) + '</span><h2 id="dd-title">' + esc(d.title) + '</h2><p class="value">' + esc(d.intro) + '</p>' +
      finding(d.funnelFinding) + funnel + finding(d.compareFinding) + compare +
      '<h3>What I recommended</h3><ol class="recs">' + d.recommendations.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>' +
      '<dl class="roles">' + d.roles.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl></section>';
  }
  function assetThumb(x) {
    return '<figure class="asset"><button class="thumb" data-asset="' + esc(x.id) + '" aria-label="Enlarge ' + esc(x.title) + '"><img src="' + esc(x.img) + '" alt="' + esc(x.title) + '" loading="lazy"></button><figcaption><span class="eyebrow">' + esc(x.category) + '</span><strong>' + esc(x.title) + '</strong><span class="muted">' + esc(x.shows) + '</span>' +
      (x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">Open the live page</a>' : '') + (x.note ? '<span class="note">' + esc(x.note) + '</span>' : '') + '</figcaption></figure>';
  }

  /* ---------- Home ---------- */
  function homeHtml() {
    var p = P.profile;
    var featured = ['intelligence-dashboard', 'insights', 'reference-lab'].map(caseOf);
    var h = '';
    h += '<section id="overview" class="section hero" aria-labelledby="h-overview"><div class="hero-grid"><div>' +
      '<p class="eyebrow">' + esc(p.location) + ' · Healthcare and diagnostics</p><h1 id="h-overview">' + esc(p.name) + '</h1><p class="headline">' + esc(p.headline) + '</p>' +
      '<p class="value">' + esc(p.valueProp) + '</p><div class="cta-row"><a class="btn primary" href="' + esc(featuredResume.file) + '" target="_blank" rel="noopener">Download résumé (PDF)</a><a class="btn" href="#case-insights">Read the GeneID Insights case study</a><a class="btn" href="#resumes">All four résumés</a><a class="btn" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a></div>' +
      '<nav class="jump" aria-label="Jump to experience by role"><span class="eyebrow">Jump to the work for your role</span><ul>' + P.areas.map(function (a) { return '<li><a href="#' + a.id + '">' + esc(a.nav) + '</a></li>'; }).join('') + '</ul></nav></div>' +
      '<img class="portrait" src="' + esc(p.photo) + '" alt="Portrait of Jessica Subirats" width="148" height="148"></div>' +
      '<dl class="metrics">' + P.metrics.map(function (m) { return '<div><dt>' + esc(m.label) + '</dt><dd>' + esc(m.value) + '</dd><p>' + esc(m.note) + '</p></div>'; }).join('') + '</dl></section>';
    P.areas.forEach(function (a) {
      var r = resumeOf(a.resume);
      h += '<section id="' + a.id + '" class="section area" aria-labelledby="h-' + a.id + '"><h2 id="h-' + a.id + '">' + esc(a.title) + '</h2><p class="intro">' + esc(a.intro) + '</p>' + chips(a.competencies) +
        leadHtml(caseOf(a.lead)) +
        (a.example ? exampleHtml(a.example) : '') +
        (a.id === 'sales' ? leadershipHtml() : '') +
        '<h3 class="mini">More work in this area</h3><div class="grid2">' + a.cases.map(function (id) { return caseCard(caseOf(id), true); }).join('') + '</div>' +
        '<div class="resume-cta"><div><span class="eyebrow">Matching résumé</span><strong>' + esc(r.title) + '</strong></div><a class="btn primary" href="' + esc(r.file) + '" target="_blank" rel="noopener">Download PDF</a></div></section>';
    });
    var cats = ['All'].concat(P.assets.map(function (x) { return x.category; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; }));
    h += '<section id="samples" class="section" aria-labelledby="h-samples"><h2 id="h-samples">Work samples</h2><p class="intro">Published web apps and anonymized reporting, grouped by what each one was for. Select any image to enlarge it.</p>' +
      '<div class="filters"><div class="chiprow" role="group" aria-label="Filter by category">' + cats.map(function (c) { return '<button class="filter" aria-pressed="' + (state.filter === c) + '" data-filter="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
      '<label class="search"><span class="sr">Search work samples</span><input id="asset-search" type="search" placeholder="Search work samples" value="' + esc(state.query) + '"></label></div><div id="asset-grid" class="assets">' + assetsHtml() + '</div></section>';
    h += '<section id="career" class="section" aria-labelledby="h-career"><h2 id="h-career">Career history</h2><ol class="timeline">' + P.career.map(function (r) {
      return '<li><div class="when">' + esc(r.dates) + '</div><div><h3>' + esc(r.title) + '</h3><p class="org">' + esc(r.org) + ' · ' + esc(r.where) + '</p><ul>' + r.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></li>';
    }).join('') + '</ol><p class="muted edu">' + esc(P.education) + '</p></section>';
    h += '<section id="resumes" class="section" aria-labelledby="h-resumes"><h2 id="h-resumes">Résumés</h2><p class="intro">Four versions of the same verified record, each ordered for a different kind of role.</p><div class="resumes">' + P.resumes.map(function (r) {
      return '<article class="card resume' + (r.featured ? ' featured' : '') + '" id="resume-' + r.id + '">' + (r.featured ? '<span class="eyebrow">Recommended</span>' : '') + '<h3>' + esc(r.title) + '</h3><p class="muted">For ' + esc(r.audience.charAt(0).toLowerCase() + r.audience.slice(1)) + '</p><p class="small">Updated ' + esc(fmtDate(r.updated)) + ' · PDF</p>' +
        '<div class="cta-row"><a class="btn primary" href="' + esc(r.file) + '" target="_blank" rel="noopener">Open PDF</a><button class="btn" data-preview="' + r.id + '">Preview</button></div>' +
        '<p class="small">Case studies: ' + r.cases.map(function (id) { var c = caseOf(id); return '<a href="#case-' + id + '">' + esc(c.title) + '</a>'; }).join(', ') + '</p></article>';
    }).join('') + '</div></section>';
    h += '<section id="contact" class="section contact" aria-labelledby="h-contact"><h2 id="h-contact">Contact</h2><p class="intro">' + esc(p.seeking) + '</p><div class="contact-grid">' +
      '<div><span class="eyebrow">Email</span><p><span class="select-all">' + esc(p.email) + '</span> <button class="linkbtn" data-copy="' + esc(p.email) + '">Copy</button></p></div>' +
      '<div><span class="eyebrow">LinkedIn</span><p><a href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">linkedin.com/in/jessica-subirats-44632a78</a></p></div>' +
      '<div><span class="eyebrow">Internal work samples</span><p><a href="' + esc(p.requestForm) + '" target="_blank" rel="noopener">Request access to redacted web apps</a></p></div></div></section>';
    return h;
  }
  function leadHtml(c) {
    var b = c.brief;
    return '<article class="card lead-case"><span class="eyebrow">Strongest example · ' + esc(c.kicker) + '</span><h3><a href="#case-' + esc(c.id) + '">' + esc(c.title) + '</a></h3>' +
      '<dl class="brief"><div><dt>The problem</dt><dd>' + esc(b.problem) + '</dd></div><div><dt>What I owned</dt><dd>' + esc(b.owned) + '</dd></div><div><dt>The result</dt><dd>' + esc(b.result) + '</dd></div></dl>' +
      '<div class="lead-links"><a class="more" href="#case-' + esc(c.id) + '">Read the full case study</a>' + deepLink(c) + '</div></article>';
  }
  function leadershipHtml() {
    var L = P.leadership;
    return '<div class="lead-grid"><div class="card"><h3 class="mini">Direct reports as Regional VP: 10, then 17 after the June to August hires</h3><ul class="reports">' + L.reports.map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>'; }).join('') + '</ul><p class="small">Also conducted performance assessments for 100+ embedded genetic testing specialists, who did not report to me directly. Reported to the CEO and COO.</p></div>' +
      '<div class="card"><h3 class="mini">How I lead</h3>' + L.philosophy.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div></div>' +
      '<div class="quotes">' + L.recommendations.map(function (q) { return '<blockquote class="card"><p>“' + esc(q.quote) + '”</p><footer><strong>' + esc(q.who) + '</strong><span>' + esc(q.role) + '</span><span class="small">' + esc(q.rel) + '</span></footer></blockquote>'; }).join('') + '</div>';
  }
  function assetsHtml() {
    var q = state.query.trim().toLowerCase();
    var list = P.assets.filter(function (x) { return (state.filter === 'All' || x.category === state.filter) && (!q || (x.title + ' ' + x.shows + ' ' + x.category).toLowerCase().indexOf(q) >= 0); });
    return list.length ? list.map(assetThumb).join('') : '<p class="muted">No work samples match. Clear the search or pick another category.</p>';
  }

  /* ---------- Case study ---------- */
  function caseHtml(c) {
    var a = areaOf(c.area);
    var sec = function (t, body, open) { return '<details class="part"' + (open ? ' open' : '') + '><summary><h2>' + t + '</h2></summary><div class="part-body">' + body + '</div></details>'; };
    var list = function (xs) { return '<ul>' + xs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    var assets = (c.assets || []).map(assetOf).filter(Boolean);
    var resumesFor = P.resumes.filter(function (r) { return r.cases.indexOf(c.id) >= 0; });
    return '<article class="case" aria-labelledby="case-title"><nav class="crumbs" aria-label="Breadcrumb"><a href="#overview">Overview</a><span aria-hidden="true">/</span><a href="#' + a.id + '">' + esc(a.nav) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(c.title) + '</span></nav>' +
      '<p class="eyebrow">' + esc(c.kicker) + '</p><h1 id="case-title">' + esc(c.title) + '</h1><p class="value">' + esc(c.summary) + '</p>' +
      (c.deepDive ? '<p class="onpage"><span class="eyebrow">Also on this page</span><a href="#case-' + esc(c.id) + '/' + esc(c.deepDive.id) + '">' + esc(c.deepDive.title) + '</a></p>' : '') +
      '<div class="card outcomes"><h2 class="mini">Key outcomes</h2>' + list(c.outcomes) + '</div>' +
      sec('Business challenge', '<p>' + esc(c.challenge) + '</p>', true) +
      sec('My responsibility', '<p>' + esc(c.responsibility) + '</p>', true) +
      sec('Strategic approach', list(c.approach), false) +
      sec('Execution', list(c.execution), false) +
      sec('Outcome', '<p>' + esc(c.outcome) + '</p>', false) +
      (c.deepDive ? deepDiveHtml(c) : '') +
      '<div class="case-foot"><div><h2 class="mini">Relevant competencies</h2>' + chips(c.competencies) + '</div>' +
      (assets.length ? '<div><h2 class="mini">Supporting evidence</h2><div class="assets compact">' + assets.map(assetThumb).join('') + '</div></div>' : '') +
      '<div class="two"><div><h2 class="mini">Related case studies</h2><ul class="links">' + c.related.map(function (id) { var r = caseOf(id); return '<li><a href="#case-' + id + '">' + esc(r.title) + '</a><span>' + esc(r.kicker) + '</span></li>'; }).join('') + '</ul></div>' +
      (resumesFor.length ? '<div><h2 class="mini">Résumé that fits this work</h2>' + resumesFor.map(function (r) { return '<p><a href="' + esc(r.file) + '" target="_blank" rel="noopener">' + esc(r.title) + ' (PDF)</a></p>'; }).join('') + '</div>' : '') + '</div>' +
      '<p class="small"><a href="#' + a.id + '">Back to ' + esc(a.nav) + '</a> · <a href="#case-' + c.id + '" data-share="case-' + c.id + '">Copy a link to this case study</a></p></div></article>';
  }

  /* ---------- Routing and chrome ---------- */
  var main = $('#main'), observer = null, lastView = '';
  function setActive(id) { $$('.nav a').forEach(function (a) { if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
  function observe() {
    if (observer) observer.disconnect();
    if (!('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); }); }, { rootMargin: '-30% 0px -60% 0px' });
    $$('#main > .section[id]').forEach(function (s) { observer.observe(s); });
  }
  function scrollToId(id, smooth) { var el = document.getElementById(id); if (!el) { window.scrollTo(0, 0); return; } el.scrollIntoView({ behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto', block: 'start' }); }
  function route() {
    var h = decodeURIComponent((location.hash || '').slice(1)) || 'overview';
    closeMenu();
    var parts = h.indexOf('case-') === 0 ? h.slice(5).split('/') : [];
    if (parts.length && caseOf(parts[0])) {
      var c = caseOf(parts[0]), sub = parts[1] || '';
      if (lastView !== 'case-' + c.id) { main.innerHTML = caseHtml(c); lastView = 'case-' + c.id; }
      if (observer) observer.disconnect();
      setActive(c.area);
      var t = sub && document.getElementById(sub) ? $('#dd-title') : $('#case-title');
      document.title = (sub && c.deepDive && sub === c.deepDive.id ? c.deepDive.title : c.title) + ' · Jessica Subirats';
      if (sub && document.getElementById(sub)) requestAnimationFrame(function () { scrollToId(sub, false); }); else window.scrollTo(0, 0);
      if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      return;
    }
    var target = h;
    if (h.indexOf('focus-') === 0 && FOCUS_ALIAS[h.slice(6)]) target = FOCUS_ALIAS[h.slice(6)];
    if (h.indexOf('resume-') === 0) target = h;
    if (lastView !== 'home') { main.innerHTML = homeHtml(); lastView = 'home'; observe(); }
    document.title = 'Jessica Subirats · Healthcare Strategy & Commercial Development';
    setActive(target);
    requestAnimationFrame(function () { scrollToId(target, true); });
  }
  function closeMenu() { document.body.classList.remove('menu-open'); var b = $('#menu-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }

  function copyText(text, btn) {
    var done = function () { if (btn) { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1500); } };
    try { navigator.clipboard.writeText(text).then(done, function () { prompt0(text); }); } catch (e) { prompt0(text); }
  }
  function prompt0(text) { var i = $('#copy-fallback'); i.value = text; i.hidden = false; i.select(); }

  function openLightbox(src, title, caption) { var d = $('#lightbox'); $('#lb-img').src = src; $('#lb-img').alt = title; $('#lb-title').textContent = title; $('#lb-caption').textContent = caption || ''; if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a'); if (!t) return;
    if (t.dataset.filter) { state.filter = t.dataset.filter; $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)); }); $('#asset-grid').innerHTML = assetsHtml(); return; }
    if (t.dataset.asset) { var x = assetOf(t.dataset.asset); openLightbox(x.img, x.title, x.shows + (x.note ? ' ' + x.note : '')); return; }
    if (t.dataset.preview) { var r = resumeOf(t.dataset.preview); openLightbox('preview-' + r.id + '.png', r.title + ' résumé, page 1', 'Open the PDF for both pages.'); return; }
    if (t.dataset.copy) { copyText(t.dataset.copy, t); return; }
    if (t.dataset.share) { e.preventDefault(); var url = location.href.split('#')[0] + '#' + t.dataset.share; copyText(url, t); return; }
    if (t.id === 'menu-btn') { var open = !document.body.classList.contains('menu-open'); document.body.classList.toggle('menu-open', open); t.setAttribute('aria-expanded', String(open)); return; }
    if (t.id === 'to-top') { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
    if (t.id === 'lb-close') { $('#lightbox').close(); return; }
    var href = t.getAttribute('href');
    if (href && href.charAt(0) === '#' && href === location.hash) { e.preventDefault(); route(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'asset-search') { state.query = e.target.value; $('#asset-grid').innerHTML = assetsHtml(); } });
  window.addEventListener('scroll', function () { $('#to-top').hidden = window.scrollY < 600; }, { passive: true });
  window.addEventListener('hashchange', route);

  $('#nav-list').innerHTML = NAV.map(function (n) { return '<li><a href="#' + n[0] + '">' + esc(n[1]) + '</a></li>'; }).join('');
  $('#side-name').textContent = P.profile.name;
  route();
})();

