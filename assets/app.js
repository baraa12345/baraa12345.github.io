(function () {
  var D = window.PORTFOLIO, main = document.getElementById("main");
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var byId = {}; D.projects.forEach(function (p) { byId[p.id] = p; });
  var state = { q: "", cat: "All" };

  /* Theme */
  var btn = document.getElementById("themeBtn");
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function paintTheme() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.innerHTML = dark ? SUN : MOON;
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    if (window.__redraw) window.__redraw();
  }
  btn.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  var header = document.querySelector("header");
  addEventListener("scroll", function () { header.classList.toggle("scrolled", scrollY > 8); }, { passive: true });

  /* Views */
  function stack(list) { return '<div class="stack">' + list.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>"; }

  function home() {
    var P = D.person, feat = D.projects.filter(function (p) { return p.featured; });
    var groups = {}; D.skills.forEach(function (s) { (groups[s.group] = groups[s.group] || []).push(s); });
    var edu = D.education[0];
    main.innerHTML =
      '<div class="wrap"><div class="hero"><div>' +
        '<div class="status">' + esc(P.status) + '</div>' +
        '<h1>Al baraa<br>Mashaab</h1>' +
        '<p class="lede">Senior CS student on the AI track at ' + esc(P.university) + '. I build <strong>machine learning models, AI agents and route-planning systems</strong> that solve real problems.</p>' +
        '<div class="cta"><a class="btn primary" href="#work">See my projects</a><a class="btn ghost" href="mailto:' + esc(P.email) + '">Email me</a></div>' +
        '<div class="facts"><div><b>BSc Computer Science</b>' + esc(P.university) + '</div><div><b>Senior</b>Fall 2026</div><div><b>AI track</b>ML, DL, agents</div></div>' +
      '</div>' +
      '<div class="map" id="map" role="img" aria-label="Interactive road network. Tap anywhere to find the fastest emergency route to that point."><canvas id="net"></canvas>' +
        '<div class="map-note"><span>Tap the map to route an ambulance there</span><span id="hops"><b>Shortest path</b> via Dijkstra</span></div></div>' +
      '</div></div>' +

      '<section id="work"><div class="wrap"><div class="sec-head"><h2>Featured projects</h2><p>Research, team builds and competition work from my senior year. Open any project for the full case study.</p></div>' +
        '<div class="featured">' + feat.map(function (p) {
          return '<a class="card feat" href="#' + p.id + '">' + (p.image ? '<div class="shot"><img src="' + p.image + '" alt="' + esc(p.imageAlt) + '" loading="lazy"></div>' : "") +
            '<div class="body"><div class="ctx">' + esc(p.context) + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p>' + stack(p.stack) + '<span class="more">Read the case study</span></div></a>';
        }).join("") + '</div></div></section>' +

      '<section id="all"><div class="wrap"><div class="sec-head"><h2>All projects</h2><p>Search by name or technology, or filter by area.</p></div>' +
        '<div class="tools"><input class="search" id="q" type="search" placeholder="Search projects, e.g. XGBoost" aria-label="Search projects" value="' + esc(state.q) + '">' +
        '<div class="filters" role="group" aria-label="Filter by area">' + ["All"].concat(D.categories).map(function (c) { return '<button type="button" data-cat="' + esc(c) + '" aria-pressed="' + (state.cat === c) + '">' + esc(c) + '</button>'; }).join("") + '</div></div>' +
        '<div class="list" id="list" aria-live="polite"></div></div></section>' +

      '<section id="about"><div class="wrap"><div class="sec-head"><h2>About me</h2><p>' + esc(P.city) + '</p></div>' +
        '<div class="two"><div class="about">' + P.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '</div>' +
        '<div>' + D.experience.map(function (x) {
          return '<div class="card exp"><h3>' + esc(x.role) + '</h3><div class="when">' + esc(x.org) + ' · ' + esc(x.when) + '</div><ul>' + x.points.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul>' + (x.project ? '<a href="#' + x.project + '">See the project</a>' : "") + '</div>';
        }).join("") + '</div></div></div></section>' +

      '<section id="skills"><div class="wrap"><div class="sec-head"><h2>Skills, with where I used them</h2><p>Each skill links to the projects that use it.</p></div><div class="skills">' +
        Object.keys(groups).map(function (g) {
          return '<div class="card skill-group"><h3>' + esc(g) + '</h3>' + groups[g].map(function (s) {
            return '<div class="skill"><b>' + esc(s.name) + '</b><div class="used">' + s.used.map(function (id) { return byId[id] ? '<a href="#' + id + '">' + esc(byId[id].title) + '</a>' : ""; }).join("") + '</div></div>';
          }).join("") + '</div>';
        }).join("") + '</div></div></section>' +

      '<section id="education"><div class="wrap"><div class="sec-head"><h2>Education</h2><p>' + esc(edu.degree) + ', ' + esc(edu.school) + '. ' + esc(edu.detail) + '.</p></div>' +
        '<ol class="timeline">' + edu.courses.map(function (c) {
          return '<li' + (c.now ? ' class="now"' : "") + '><div class="term">' + esc(c.term) + '</div><div class="courses">' + c.list.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + '</div></li>';
        }).join("") + '</ol></div></section>' +

      '<div class="wrap"><div class="contact" id="contact"><h2>Have an internship or research role in AI?</h2>' +
        '<p>I\'m looking for internships and research opportunities in AI and data science. Send me a message and I\'ll get back to you quickly.</p>' +
        '<a class="email" href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a>' +
        '<div class="other"><a href="' + esc(P.github) + '" target="_blank" rel="noopener">GitHub: baraa12345</a><a href="tel:+966' + esc(P.phone.slice(1)) + '">Phone: ' + esc(P.phone) + '</a></div></div>' +
        '<footer>© 2026 ' + esc(P.name) + '</footer></div>';

    renderList();
    document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value; renderList(); });
    document.querySelectorAll(".filters button").forEach(function (b) {
      b.addEventListener("click", function () {
        state.cat = b.dataset.cat;
        document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        renderList();
      });
    });
    startMap();
  }

  function renderList() {
    var q = state.q.trim().toLowerCase();
    var items = D.projects.filter(function (p) {
      if (state.cat !== "All" && p.category !== state.cat) return false;
      if (!q) return true;
      return [p.title, p.tagline, p.summary, p.context, p.category].concat(p.stack).join(" ").toLowerCase().indexOf(q) >= 0;
    });
    document.getElementById("list").innerHTML = items.length ? items.map(function (p) {
      return '<a class="card row" href="#' + p.id + '"><div><div class="ctx">' + esc(p.context) + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.tagline) + '</p></div><span class="arrow">Case study</span></a>';
    }).join("") : '<p class="empty">No projects match that search. Try a technology like "Python" or clear the filter.</p>';
  }

  function caseStudy(p) {
    main.innerHTML = '<div class="wrap case"><a class="back" href="#work">← All projects</a>' +
      '<div class="ctx">' + esc(p.context) + '</div><h1>' + esc(p.title) + '</h1><p class="tag">' + esc(p.tagline) + '</p>' +
      '<dl class="case-meta"><div class="card"><dt>Team</dt><dd>' + esc(p.team) + '</dd></div><div class="card"><dt>My role</dt><dd>' + esc(p.role) + '</dd></div><div class="card"><dt>Stack</dt><dd>' + esc(p.stack.join(", ")) + '</dd></div></dl>' +
      (p.image ? '<div class="card case-shot"><img src="' + p.image + '" alt="' + esc(p.imageAlt) + '"></div>' : "") +
      '<div class="case-body"><div><h2>Overview</h2><p>' + esc(p.summary) + '</p>' +
        p.sections.map(function (s) { return '<h2>' + esc(s.h) + '</h2>' + (s.p ? '<p>' + esc(s.p) + '</p>' : "") + (s.list ? '<ul>' + s.list.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul>' : ""); }).join("") +
      '</div><aside class="card side">' +
        (p.repo ? '<a class="btn primary" href="' + esc(p.repo) + '" target="_blank" rel="noopener">View code on GitHub</a>' + (p.repoNote ? '<small>' + esc(p.repoNote) + '</small>' : "") : '<small>' + (p.id === "whatsapp-agent" ? "Private client work, so the code isn't public." : "The code for this project isn't available, so this page is based on the project report.") + '</small>') +
        '<a class="btn ghost" href="#contact">Ask me about it</a></aside></div></div>';
    window.__redraw = null;
  }

  function route() {
    var id = location.hash.slice(1);
    if (byId[id]) { caseStudy(byId[id]); scrollTo(0, 0); document.title = byId[id].title + " | Al baraa Mashaab"; return; }
    if (!document.getElementById("map")) home();
    document.title = "Al baraa Mashaab | CS & AI Portfolio";
    if (id && id !== "top") { var el = document.getElementById(id); if (el) el.scrollIntoView(); } else scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();

  /* Hero road network: seeded graph, Dijkstra route drawn in amber */
  function startMap() {
    var box = document.getElementById("map"), cv = document.getElementById("net"), ctx = cv.getContext("2d"), hopsEl = document.getElementById("hops");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var N = 46, nodes = [], adj = [], W = 0, H = 0, path = [], progress = 1, startT = 0, src = 0, dst = 0, i, j, k;
    for (i = 0; i < N; i++) { nodes.push({ x: 0.06 + rnd() * 0.88, y: 0.06 + rnd() * 0.76 }); adj.push([]); }
    function d(a, b) { var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y; return Math.sqrt(dx * dx + dy * dy); }
    for (i = 0; i < N; i++) {
      var near = []; for (j = 0; j < N; j++) if (j !== i) near.push([d(i, j), j]);
      near.sort(function (a, b) { return a[0] - b[0]; });
      for (k = 0; k < 3; k++) { (function (n, dist) { if (adj[i].every(function (e) { return e.to !== n; })) { var w = dist * (0.7 + rnd() * 1.1); adj[i].push({ to: n, w: w }); adj[n].push({ to: i, w: w }); } })(near[k][1], near[k][0]); }
    }
    for (i = 1; i < N; i++) if (nodes[i].x < nodes[src].x) src = i;
    function dijkstra(s, t) {
      var dist = [], prev = [], done = [], a, it, v, u, c, p = [];
      for (a = 0; a < N; a++) { dist.push(Infinity); prev.push(-1); done.push(false); }
      dist[s] = 0;
      for (it = 0; it < N; it++) {
        u = -1; for (v = 0; v < N; v++) if (!done[v] && (u < 0 || dist[v] < dist[u])) u = v;
        if (u < 0 || dist[u] === Infinity) break; done[u] = true; if (u === t) break;
        adj[u].forEach(function (e) { if (dist[u] + e.w < dist[e.to]) { dist[e.to] = dist[u] + e.w; prev[e.to] = u; } });
      }
      for (c = t; c !== -1; c = prev[c]) p.unshift(c);
      return p[0] === s ? p : [s];
    }
    function P(n) { return [nodes[n].x * W, nodes[n].y * H]; }
    function draw() {
      if (!document.body.contains(cv)) return;
      ctx.clearRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(185,196,214,0.22)"; ctx.lineWidth = 1.5;
      for (var a = 0; a < N; a++) adj[a].forEach(function (e) { if (e.to < a) return; var p1 = P(a), p2 = P(e.to); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); });
      ctx.fillStyle = "rgba(185,196,214,0.55)";
      for (a = 0; a < N; a++) { var pp = P(a); ctx.beginPath(); ctx.arc(pp[0], pp[1], 2.6, 0, 7); ctx.fill(); }
      if (path.length > 1) {
        var segs = path.length - 1, upto = progress * segs, a0 = P(path[0]), head = a0;
        ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 4.5; ctx.shadowColor = "rgba(245,158,11,0.6)"; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.moveTo(a0[0], a0[1]);
        for (var s = 0; s < segs && s < upto; s++) { var q1 = P(path[s]), q2 = P(path[s + 1]), f = Math.min(1, upto - s); head = [q1[0] + (q2[0] - q1[0]) * f, q1[1] + (q2[1] - q1[1]) * f]; ctx.lineTo(head[0], head[1]); }
        ctx.stroke(); ctx.shadowBlur = 0;
        var t = P(dst); ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(t[0], t[1], 10, 0, 7); ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(head[0], head[1], 6, 0, 7); ctx.fill();
      }
      var o = P(src); ctx.fillStyle = "#1C7C8C"; ctx.beginPath(); ctx.arc(o[0], o[1], 8, 0, 7); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
    }
    function tick(now) { var dur = 350 + path.length * 120, raw = Math.min(1, (now - startT) / dur); progress = 1 - Math.pow(1 - raw, 3); draw(); if (raw < 1) requestAnimationFrame(tick); }
    function routeTo(t) {
      dst = t; path = dijkstra(src, t);
      hopsEl.innerHTML = path.length > 1 ? "<b>" + (path.length - 1) + " road segments</b> on the fastest route" : "<b>No route</b> to that point, try another";
      startT = performance.now(); if (reduce) { progress = 1; draw(); } else { progress = 0; requestAnimationFrame(tick); }
    }
    function size() { if (!document.body.contains(cv)) return; var dpr = Math.min(devicePixelRatio || 1, 2); W = box.clientWidth; H = box.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); }
    box.addEventListener("click", function (ev) {
      var r = box.getBoundingClientRect(), x = (ev.clientX - r.left) / W, y = (ev.clientY - r.top) / H, best = -1, bd = 9;
      for (var n = 0; n < N; n++) { if (n === src) continue; var dx = nodes[n].x - x, dy = nodes[n].y - y, dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = n; } }
      if (best >= 0) routeTo(best);
    });
    addEventListener("resize", size); window.__redraw = draw; size();
    var far = 0; for (var q = 1; q < N; q++) if (nodes[q].x > nodes[far].x) far = q;
    setTimeout(function () { routeTo(far); }, reduce ? 0 : 400);
  }
})();
