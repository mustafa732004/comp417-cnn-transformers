/* COMP417 study site — router, cards, methods, drill engine, progress */
(function () {
  "use strict";

  var KEY = "comp417:progress:v1";
  var THEORY = {
    cnn: { title: "Lecture 9 — Convolutional Neural Networks", cards: window.THEORY_CNN },
    tf:  { title: "Lecture 10 — Transformers", cards: window.THEORY_TF }
  };
  var METHODS = window.METHODS;
  var DRILLS = window.DRILLS;

  // give every theory card a stable id (used as the progress key)
  Object.keys(THEORY).forEach(function (k) {
    THEORY[k].cards.forEach(function (c, i) { if (!c.id) c.id = k + "-" + i; });
  });
  var app = document.getElementById("app");

  /* ---------- storage ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { theory: {}, drill: {} };
      var p = JSON.parse(raw);
      p.theory = p.theory || {};
      p.drill = p.drill || {};
      return p;
    } catch (e) { return { theory: {}, drill: {} }; }
  }
  function save(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
  }
  var progress = load();

  function markTheory(id, val) {
    progress.theory[id] = { known: val, ts: Date.now() };
    save(progress);
  }
  function recordDrill(id, ok) {
    var rec = progress.drill[id] || { correct: 0, wrong: 0 };
    if (ok) rec.correct += 1; else rec.wrong += 1;
    rec.lastOk = ok; rec.ts = Date.now();
    progress.drill[id] = rec;
    save(progress);
  }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d; }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function norm(s) {
    return String(s).toLowerCase().replace(/,/g, "").replace(/×/g, "x")
      .replace(/\s+/g, "").replace(/%/g, "").trim();
  }
  function setActiveNav(route) {
    var links = document.querySelectorAll("#nav a");
    var r = String(route).replace(/^#/, "");
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute("href").replace(/^#/, "");
      links[i].classList.toggle("active", h === r || (r.indexOf(h) === 0 && h !== "/home"));
    }
    document.getElementById("nav").classList.remove("open");
  }

  /* ---------- home ---------- */
  function renderHome() {
    var cnn = THEORY.cnn.cards.length, tf = THEORY.tf.cards.length;
    var knownC = 0, knownT = 0;
    THEORY.cnn.cards.forEach(function (c) { if (progress.theory[c.id] && progress.theory[c.id].known) knownC++; });
    THEORY.tf.cards.forEach(function (c) { if (progress.theory[c.id] && progress.theory[c.id].known) knownT++; });
    app.innerHTML =
      '<section class="hero">' +
      '<h1>COMP417 — CNN &amp; Transformers</h1>' +
      '<p class="lead">Everything you need to memorise from Lecture 9 (Convolutional Neural Networks) and Lecture 10 (Transformers), plus the exact procedure for every calculation the course uses. Tap a card to test yourself; the drill mixes theory and numbers.</p>' +
      '<div class="tiles">' +
      '<a class="tile" href="#/theory/cnn"><b>Theory · Lecture 9</b><span>' + cnn + ' cards · CNN · ' + knownC + ' marked known</span></a>' +
      '<a class="tile" href="#/theory/tf"><b>Theory · Lecture 10</b><span>' + tf + ' cards · Transformers · ' + knownT + ' marked known</span></a>' +
      '<a class="tile" href="#/methods"><b>How to solve</b><span>' + METHODS.length + ' methods, each with a worked example and practice</span></a>' +
      '<a class="tile" href="#/drill"><b>Drill</b><span>' + DRILLS.length + ' questions: MCQ + compute-the-value</span></a>' +
      '<a class="tile" href="#/summary"><b>Summary</b><span>What is strong and what is weak</span></a>' +
      '</div></section>' +
      '<h2>How to use it</h2>' +
      '<div class="grid">' +
      '<div class="panel"><h3>1 · Theory first</h3><p class="small">Read a lecture once end to end. On the second pass, hide every answer and say the meaning out loud before tapping the card.</p></div>' +
      '<div class="panel"><h3>2 · Then the methods</h3><p class="small">Each method is numbered steps plus a worked example with the real numbers from the slides. Do the practice item with a pen before opening the answer.</p></div>' +
      '<div class="panel"><h3>3 · Drill, then check</h3><p class="small">The drill scores every answer. The summary page tells you which lecture and which method you are weak in — go back to that card or that method, not to the whole lecture.</p></div>' +
      '</div>';
    setActiveNav("#/home");
  }

  /* ---------- theory ---------- */
  function renderTheory(lec) {
    var data = THEORY[lec];
    var cards = data.cards;
    var known = cards.filter(function (c) { return progress.theory[c.id] && progress.theory[c.id].known; }).length;
    var html = '<h1>' + esc(data.title) + '</h1>' +
      '<p class="lead">' + cards.length + ' cards. Tap a card to reveal the meaning, then mark it so the site remembers what you already know.</p>' +
      '<div class="bar"><i style="width:' + pct(known, cards.length) + '%"></i></div>' +
      '<p class="muted">' + known + ' of ' + cards.length + ' marked known</p>' +
      '<div class="chips">' +
      '<button class="chip on" data-filter="all">All</button>' +
      '<button class="chip" data-filter="todo">Not known yet</button>' +
      '<button class="chip" data-filter="known">Known</button>' +
      '</div><div id="cards"></div>';

    app.innerHTML = html;
    var host = document.getElementById("cards");

    function draw(filter) {
      host.innerHTML = "";
      cards.forEach(function (c, i) {
        var rec = progress.theory[c.id];
        var isKnown = !!(rec && rec.known);
        if (filter === "todo" && isKnown) return;
        if (filter === "known" && !isKnown) return;
        var card = el('<article class="card' + (isKnown ? " known" : "") + '" data-id="' + c.id + '">' +
          '<div class="topic">' + esc(c.topic) + '</div>' +
          '<p class="term">' + esc(c.term) + '</p>' +
          '<div class="hint">tap to reveal</div>' +
          '<div class="body"><p>' + esc(c.meaning) + '</p>' +
          (c.detail ? '<p class="small muted">' + esc(c.detail) + '</p>' : '') +
          '<div class="card-actions">' +
          '<button class="btn small good" data-mark="1">I know this</button>' +
          '<button class="btn small warn" data-mark="0">Review later</button>' +
          '</div></div></article>').firstChild;
        var body = card.querySelector(".body");
        var hint = card.querySelector(".hint");
        card.addEventListener("click", function (ev) {
          if (ev.target.closest("[data-mark]")) return;
          card.classList.toggle("open");
          hint.style.display = card.classList.contains("open") ? "none" : "block";
        });
        card.querySelectorAll("[data-mark]").forEach(function (b) {
          b.addEventListener("click", function (ev) {
            ev.stopPropagation();
            markTheory(c.id, b.getAttribute("data-mark") === "1");
            if (filter === "all") { card.classList.remove("known"); }
            else { card.remove(); }
            updateBar();
          });
        });
        host.appendChild(card);
      });
      if (!host.children.length) {
        host.innerHTML = '<p class="muted">Nothing here — switch the filter.</p>';
      }
    }

    function updateBar() {
      var k = cards.filter(function (c) { return progress.theory[c.id] && progress.theory[c.id].known; }).length;
      var bar = app.querySelector(".bar i");
      if (bar) bar.style.width = pct(k, cards.length) + "%";
      var m = app.querySelector(".muted");
      if (m && m.parentNode === app) m.textContent = k + " of " + cards.length + " marked known";
    }

    app.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        app.querySelectorAll("[data-filter]").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        draw(b.getAttribute("data-filter"));
      });
    });
    draw("all");
    setActiveNav("#/theory/" + lec);
  }

  /* ---------- methods ---------- */
  function renderMethods() {
    var html = '<h1>How to solve</h1>' +
      '<p class="lead">One block per calculation the course uses. Each has the formula, numbered steps, a worked example with the deck\'s own numbers, and a practice item to try yourself.</p>';
    var groups = [
      { k: "cnn", name: "Lecture 9 — CNN calculations" },
      { k: "tf", name: "Lecture 10 — Transformer calculations" }
    ];
    groups.forEach(function (g) {
      var list = METHODS.filter(function (m) { return m.lec === g.k; });
      html += '<h2>' + g.name + '</h2>';
      list.forEach(function (m) {
        html += '<article class="method" id="' + m.id + '">' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<p class="small muted">' + esc(m.use) + '</p>' +
          (m.formula ? '<div class="formula">' + esc(m.formula) + '</div>' : '') +
          '<h4 class="small">Steps</h4><ol class="steps">' +
          m.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") +
          '</ol>';
        if (m.example) {
          html += '<h4 class="small">Worked example</h4><p class="small">' + esc(m.example.given) + '</p>' +
            '<div class="work">' + m.example.work.map(esc).join("\n") + '</div>' +
            '<p class="small answer">Answer: ' + esc(m.example.answer) + '</p>';
        }
        if (m.practice) {
          html += '<details class="practice"><summary>Practice: ' + esc(m.practice.q) + '</summary>' +
            '<p class="small answer">Answer: ' + esc(m.practice.answer) + '</p>' +
            '<div class="work">' + m.practice.working.map(esc).join("\n") + '</div></details>';
        }
        html += '</article>';
      });
    });
    app.innerHTML = html;
    setActiveNav("#/methods");
  }

  /* ---------- drill ---------- */
  var drillState = null;

  function renderDrill() {
    if (!drillState) {
      app.innerHTML = '<h1>Drill</h1>' +
        '<p class="lead">Mixed questions: multiple choice on the theory, and compute-the-value items where you type the number. Every answer shows the working afterwards, and the score feeds the summary page.</p>' +
        '<div class="drillbox">' +
        '<h3>Choose a set</h3>' +
        '<div class="chips" id="scope">' +
        '<button class="chip on" data-scope="all">Everything (' + DRILLS.length + ')</button>' +
        '<button class="chip" data-scope="cnn">Lecture 9 · CNN</button>' +
        '<button class="chip" data-scope="tf">Lecture 10 · Transformers</button>' +
        '<button class="chip" data-scope="mcq">MCQ only</button>' +
        '<button class="chip" data-scope="compute">Compute only</button>' +
        '</div>' +
        '<button class="btn" id="startDrill">Start</button>' +
        '<p class="muted small" style="margin-top:12px">Questions are shuffled. Nothing is timed — accuracy is what the summary measures.</p>' +
        '</div>';
      var scope = "all";
      app.querySelectorAll("[data-scope]").forEach(function (b) {
        b.addEventListener("click", function () {
          app.querySelectorAll("[data-scope]").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on"); scope = b.getAttribute("data-scope");
        });
      });
      document.getElementById("startDrill").addEventListener("click", function () {
        var pool = DRILLS.filter(function (d) {
          if (scope === "all") return true;
          if (scope === "cnn" || scope === "tf") return d.lec === scope;
          return d.type === scope;
        });
        drillState = { pool: shuffle(pool), i: 0, correct: 0, answered: 0 };
        drawDrill();
      });
      setActiveNav("#/drill");
      return;
    }
    drawDrill();
  }

  function drawDrill() {
    var st = drillState;
    if (st.i >= st.pool.length) { drillDone(); return; }
    var q = st.pool[st.i];
    var head = '<div class="drillhead"><div><span class="tag">' + (q.lec === "cnn" ? "Lecture 9" : "Lecture 10") + '</span>' +
      '<span class="tag">' + esc(q.topic) + '</span></div>' +
      '<div class="count">' + (st.i + 1) + ' / ' + st.pool.length + ' · score ' + st.correct + '/' + st.answered + '</div></div>';
    var body = "";
    if (q.type === "mcq") {
      body = '<p><b>' + esc(q.q) + '</b></p>' +
        '<div id="opts">' + q.options.map(function (o, idx) {
          return '<button class="opt" data-idx="' + idx + '">' + esc(o) + '</button>';
        }).join("") + '</div>';
    } else {
      body = '<p><b>' + esc(q.q) + '</b></p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
        '<input class="answerinput" id="ans" placeholder="your number" autocomplete="off">' +
        '<button class="btn" id="check">Check</button></div>';
    }
    app.innerHTML = '<h1>Drill</h1><div class="drillbox">' + head + body +
      '<div class="feedback" id="fb"></div>' +
      '<div style="margin-top:14px"><button class="btn ghost" id="next" style="display:none">Next →</button></div>' +
      '</div>';
    setActiveNav("#/drill");

    var fb = document.getElementById("fb");
    var next = document.getElementById("next");
    next.addEventListener("click", function () { st.i++; drawDrill(); });

    function finish(ok) {
      st.answered++;
      if (ok) st.correct++;
      recordDrill(q.id, ok);
      fb.className = "feedback show " + (ok ? "ok" : "no");
      if (q.type === "mcq") {
        fb.innerHTML = '<b>' + (ok ? "Correct." : "Not quite.") + '</b> ' + esc(q.why) +
          (q.working ? '<div class="work">' + q.working.map(esc).join("\n") + '</div>' : "");
      } else {
        fb.innerHTML = '<b>' + (ok ? "Correct." : "Answer: " + esc(q.answer)) + '</b>' +
          '<div class="work">' + q.working.map(esc).join("\n") + '</div>';
      }
      var cnt = app.querySelector(".count");
      if (cnt) cnt.textContent = (st.i + 1) + " / " + st.pool.length + " · score " + st.correct + "/" + st.answered;
      next.style.display = "inline-block";
      next.focus();
    }

    if (q.type === "mcq") {
      app.querySelectorAll(".opt").forEach(function (b) {
        b.addEventListener("click", function () {
          var idx = parseInt(b.getAttribute("data-idx"), 10);
          var ok = idx === q.answer;
          app.querySelectorAll(".opt").forEach(function (x) {
            x.disabled = true;
            var xi = parseInt(x.getAttribute("data-idx"), 10);
            if (xi === q.answer) x.classList.add("correct");
            else if (xi === idx) x.classList.add("wrong");
          });
          finish(ok);
        });
      });
    } else {
      var input = document.getElementById("ans");
      var check = document.getElementById("check");
      function submit() {
        var v = norm(input.value);
        if (!v) return;
        var ok = (q.accept || [q.answer]).some(function (a) { return norm(a) === v; });
        input.disabled = true; check.disabled = true;
        finish(ok);
      }
      check.addEventListener("click", submit);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
      input.focus();
    }
  }

  function drillDone() {
    var st = drillState;
    var p = pct(st.correct, st.answered);
    app.innerHTML = '<h1>Drill finished</h1>' +
      '<div class="drillbox"><h2 style="margin-top:0">' + st.correct + ' / ' + st.answered + ' — ' + p + '%</h2>' +
      '<div class="bar"><i style="width:' + p + '%"></i></div>' +
      '<p class="muted">Saved to this browser. The summary page shows where the misses came from.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">' +
      '<button class="btn" id="again">New drill</button>' +
      '<a class="btn ghost" href="#/summary">See summary</a></div></div>';
    document.getElementById("again").addEventListener("click", function () {
      drillState = null; renderDrill();
    });
    drillState = null;
    setActiveNav("#/drill");
  }

  /* ---------- summary ---------- */
  function rate(correct, wrong) {
    var total = correct + wrong;
    if (!total) return { label: "not tried", cls: "none", p: 0, total: 0 };
    var p = pct(correct, total);
    var cls = p >= 80 ? "good" : (p >= 50 ? "mid" : "bad");
    return { label: p + "%", cls: cls, p: p, total: total };
  }

  function renderSummary() {
    var lecs = [{ k: "cnn", name: "Lecture 9 — CNN" }, { k: "tf", name: "Lecture 10 — Transformers" }];
    var html = '<h1>Summary</h1><p class="lead">Built from the drill answers saved in this browser. Anything under 80% is worth a second pass.</p>';

    html += '<h2>By lecture</h2><table><thead><tr><th>Lecture</th><th>Correct</th><th>Wrong</th><th>Score</th></tr></thead><tbody>';
    lecs.forEach(function (l) {
      var c = 0, w = 0;
      DRILLS.forEach(function (d) {
        if (d.lec !== l.k) return;
        var r = progress.drill[d.id];
        if (r) { c += r.correct || 0; w += r.wrong || 0; }
      });
      var rt = rate(c, w);
      html += '<tr><td>' + l.name + '</td><td class="num">' + c + '</td><td class="num">' + w +
        '</td><td><span class="pill ' + rt.cls + '">' + rt.label + '</span></td></tr>';
    });
    html += '</tbody></table>';

    html += '<h2>By method</h2><table><thead><tr><th>Method</th><th>Tried</th><th>Score</th><th>Go to</th></tr></thead><tbody>';
    METHODS.forEach(function (m) {
      var c = 0, w = 0;
      DRILLS.forEach(function (d) {
        if (d.methodId !== m.id) return;
        var r = progress.drill[d.id];
        if (r) { c += r.correct || 0; w += r.wrong || 0; }
      });
      var rt = rate(c, w);
      html += '<tr><td>' + esc(m.title) + '</td><td class="num">' + rt.total + '</td>' +
        '<td><span class="pill ' + rt.cls + '">' + rt.label + '</span></td>' +
        '<td><a href="#/methods">open</a></td></tr>';
    });
    html += '</tbody></table>';

    html += '<h2>Theory cards</h2><table><thead><tr><th>Lecture</th><th>Known</th><th>Of</th><th>Coverage</th></tr></thead><tbody>';
    lecs.forEach(function (l) {
      var cards = THEORY[l.k].cards, k = 0;
      cards.forEach(function (c) { if (progress.theory[c.id] && progress.theory[c.id].known) k++; });
      var p = pct(k, cards.length);
      var cls = p >= 80 ? "good" : (p >= 40 ? "mid" : "bad");
      html += '<tr><td>' + l.name + '</td><td class="num">' + k + '</td><td class="num">' + cards.length +
        '</td><td><span class="pill ' + cls + '">' + p + '%</span></td></tr>';
    });
    html += '</tbody></table>';

    var weak = DRILLS.filter(function (d) {
      var r = progress.drill[d.id];
      return r && (r.wrong || 0) > 0 && (r.correct || 0) < (r.wrong || 0);
    });
    html += '<h2>Missed more than once you got right</h2>';
    if (!weak.length) {
      html += '<p class="muted">Nothing here yet — answer some drill questions and this list fills itself.</p>';
    } else {
      html += '<div class="grid">' + weak.slice(0, 12).map(function (d) {
        var r = progress.drill[d.id];
        return '<div class="panel"><div class="topic small muted">' + (d.lec === "cnn" ? "Lecture 9" : "Lecture 10") + ' · ' + esc(d.topic) + '</div>' +
          '<p class="small"><b>' + esc(d.q) + '</b></p>' +
          '<p class="small muted">right ' + (r.correct || 0) + ' · wrong ' + (r.wrong || 0) + '</p></div>';
      }).join("") + '</div>';
    }

    app.innerHTML = html;
    setActiveNav("#/summary");
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || "#/home").replace("#", "");
    var parts = h.split("/").filter(Boolean);
    drillState = null;
    window.scrollTo(0, 0);
    if (parts[0] === "theory" && (parts[1] === "cnn" || parts[1] === "tf")) return renderTheory(parts[1]);
    if (parts[0] === "methods") return renderMethods();
    if (parts[0] === "drill") return renderDrill();
    if (parts[0] === "summary") return renderSummary();
    return renderHome();
  }

  document.getElementById("menuBtn").addEventListener("click", function () {
    document.getElementById("nav").classList.toggle("open");
  });
  document.getElementById("resetBtn").addEventListener("click", function () {
    if (!confirm("Clear all saved progress in this browser?")) return;
    progress = { theory: {}, drill: {} };
    save(progress);
    route();
  });
  window.addEventListener("hashchange", route);
  route();
})();
