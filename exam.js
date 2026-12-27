/* exam.js - builds the retyped exam page and recomputes every answer from raw data. */
(function () {
  "use strict";

  function f(v, d) {
    if (d === undefined) d = 2;
    var r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
    var s = r.toFixed(d);
    s = s.replace(/\.?0+$/, "");
    if (s === "-0" || s === "") s = "0";
    return s;
  }
  function sign(v, d) {
    var s = f(v, d);
    return (v >= 0 ? "+" + s : "\u2212" + s.replace("-", ""));
  }
  function num(v, d) {
    var s = f(v, d);
    return s.replace("-", "\u2212");
  }
  function matrix(tbl, opts) {
    opts = opts || {};
    var h = '<table class="mx' + (opts.cls ? " " + opts.cls : "") + '">';
    if (opts.colhead) {
      h += "<tr><th></th>";
      for (var c = 0; c < tbl[0].length; c++) h += "<th>" + (c + 1) + "</th>";
      h += "</tr>";
    }
    for (var r = 0; r < tbl.length; r++) {
      h += "<tr>";
      if (opts.rowhead) h += "<th>" + (r + 1) + "</th>";
      for (var c2 = 0; c2 < tbl[r].length; c2++) {
        var v = tbl[r][c2];
        var cls = "";
        if (opts.hi && opts.hi.indexOf(r + "," + c2) >= 0) cls = " hi";
        if (opts.neg && v < 0) cls = " neg";
        if (opts.zero && v === 0) cls += " zero";
        h += '<td class="' + cls.trim() + '">' + (opts.fmt ? opts.fmt(v) : v) + "</td>";
      }
      h += "</tr>";
    }
    return h + "</table>";
  }

  function ruleX2(W, T) {
    // W0*x1 + W1*x2 + W2 >= T  ->  x2 >= m*x1 + b   (when W1 > 0)
    var m = -W[0] / W[1], b = (T - W[2]) / W[1];
    var mtxt = Math.abs(m - 1) < 1e-9 ? "x1" : num(m) + "x1";
    var btxt = b < 0 ? "&minus; " + num(-b) : "+ " + num(b);
    return "x2 &ge; " + mtxt + " " + btxt;
  }
  function ruleScaled(W, T) {
    // scale the inequality to integers, then solve for x2
    var a = W[0], c = W[1], r = T - W[2], k = 1;
    for (var i = 0; i < 4; i++) {
      if (Math.abs(a * k - Math.round(a * k)) < 1e-9 && Math.abs(c * k - Math.round(c * k)) < 1e-9 && Math.abs(r * k - Math.round(r * k)) < 1e-9) break;
      k *= 10;
    }
    var A = Math.round(a * k), C = Math.round(c * k), R = Math.round(r * k);
    var intform = num(A) + "x1 " + (C < 0 ? "&minus; " + num(-C) : "+ " + num(C)) + "x2 &ge; " + num(R);
    // solve: C*x2 >= R - A*x1 ; C < 0 so x2 <= (A*x1 - R)/(-C)
    var m = A / (-C), b = -R / (-C);
    var mtxt = Math.abs(m - 1) < 1e-9 ? "x1" : num(m) + "x1";
    var btxt = Math.abs(b) < 1e-9 ? "" : (b < 0 ? " &minus; " + num(-b) : " + " + num(b));
    return intform + ", that is x2 &le; " + mtxt + btxt;
  }

  /* ---------------- Question 1 ---------------- */
  function simulateQ1() {
    var eta = EXAM.q1.eta, d = EXAM.q1.data;
    var W1 = [EXAM.q1.init.w11, EXAM.q1.init.w21, EXAM.q1.init.wb1], T1 = EXAM.q1.init.T1;
    var W2 = [EXAM.q1.init.w12, EXAM.q1.init.w22, EXAM.q1.init.wb2], T2 = EXAM.q1.init.T2;
    function net(W, x) { return W[0] * x[0] + W[1] * x[1] + W[2]; }
    var epochs = [], converged = false;
    for (var ep = 1; ep <= 10 && !converged; ep++) {
      var rows = [], updates = 0;
      var startW1 = W1.slice(), startW2 = W2.slice();
      for (var i = 0; i < d.length; i++) {
        var x = d[i].x, t = d[i].t;
        var n1 = net(W1, x), y1 = n1 >= T1 ? 1 : 0;
        var n2 = net(W2, x), y2 = n2 >= T2 ? 1 : 0;
        var e1 = t[0] - y1, e2 = t[1] - y2;
        var d1 = [eta * e1 * x[0], eta * e1 * x[1], eta * e1];
        var d2 = [eta * e2 * x[0], eta * e2 * x[1], eta * e2];
        var before1 = W1.slice(), before2 = W2.slice();
        if (e1) { W1 = [W1[0] + d1[0], W1[1] + d1[1], W1[2] + d1[2]]; updates++; }
        if (e2) { W2 = [W2[0] + d2[0], W2[1] + d2[1], W2[2] + d2[2]]; updates++; }
        rows.push({
          x: x, t: t, n1: n1, y1: y1, n2: n2, y2: y2, e1: e1, e2: e2,
          before1: before1, after1: W1.slice(), before2: before2, after2: W2.slice()
        });
      }
      epochs.push({ ep: ep, rows: rows, startW1: startW1, startW2: startW2, endW1: W1.slice(), endW2: W2.slice(), updates: updates });
      if (updates === 0) converged = true;
    }
    return { epochs: epochs, W1: W1, W2: W2, T1: T1, T2: T2, converged: converged };
  }

  function updText(before, after, names) {
    var parts = [];
    for (var i = 0; i < 3; i++) {
      if (Math.abs(after[i] - before[i]) > 1e-9) {
        parts.push(names[i] + ": " + num(before[i]) + " &rarr; " + num(after[i]));
      }
    }
    return parts.length ? parts.join("<br>") : '<span class="muted">none</span>';
  }

  function renderQ1(host) {
    var q = EXAM.q1, sim = simulateQ1();
    var h = "";
    h += '<div class="panel">';
    h += "<h3>Initial parameters and learning rate</h3>";
    h += '<table><tr><th></th><th>Output 1</th><th>Output 2</th></tr>';
    h += "<tr><td>Weight from x1</td><td class=\"num\">w11 = " + num(q.init.w11) + "</td><td class=\"num\">w12 = " + num(q.init.w12) + "</td></tr>";
    h += "<tr><td>Weight from x2</td><td class=\"num\">w21 = " + num(q.init.w21) + "</td><td class=\"num\">w22 = " + num(q.init.w22) + "</td></tr>";
    h += "<tr><td>Weight from bias (input = 1)</td><td class=\"num\">wb1 = " + num(q.init.wb1) + "</td><td class=\"num\">wb2 = " + num(q.init.wb2) + "</td></tr>";
    h += "<tr><td>Threshold</td><td class=\"num\">T1 = " + num(q.init.T1) + "</td><td class=\"num\">T2 = " + num(q.init.T2) + "</td></tr>";
    h += "</table>";
    h += "<p class=\"small\">Learning rate &eta; = " + num(q.eta) + "</p>";
    h += "<h3>Training data</h3>";
    h += '<table><tr><th>x1</th><th>x2</th><th>t1</th><th>t2</th></tr>';
    q.data.forEach(function (r) {
      h += "<tr><td class=\"num\">" + r.x[0] + "</td><td class=\"num\">" + r.x[1] + "</td><td class=\"num\">" + r.t[0] + "</td><td class=\"num\">" + r.t[1] + "</td></tr>";
    });
    h += "</table></div>";

    h += "<h3>The two rules</h3>";
    h += '<div class="formula">net_i = w1i*x1 + w2i*x2 + wbi*1        (i = 1, 2)\ny_i = 1 if net_i &gt;= T_i, else 0\nerror e_i = t_i - y_i\ndw = eta * e_i * x        (online: update after every pattern)</div>';
    h += '<p>The bias is a weight with a constant input of 1, so it is updated with the same rule: &Delta;wb = &eta;(t &minus; y)(1).</p>';

    h += "<h3>Worked example: the very first pattern</h3>";
    var r0 = sim.epochs[0].rows[0];
    h += '<div class="work">Pattern (0,0), target (1,1), starting weights Out1 = (' +
      num(r0.before1[0]) + ", " + num(r0.before1[1]) + ", " + num(r0.before1[2]) + ")\n" +
      "net1 = " + num(r0.before1[0]) + "(0) + " + num(r0.before1[1]) + "(0) + " + num(r0.before1[2]) + "(1) = " + num(r0.n1) + "\n" +
      "net1 = " + num(r0.n1) + " &lt; T1 = " + num(sim.T1) + "  ->  y1 = 0, but t1 = 1, so e1 = " + sign(r0.e1) + "\n" +
      "dw11 = " + num(q.eta) + "(" + sign(r0.e1) + ")(0) = 0\ndw21 = " + num(q.eta) + "(" + sign(r0.e1) + ")(0) = 0\ndwb1 = " + num(q.eta) + "(" + sign(r0.e1) + ")(1) = " + sign(q.eta * r0.e1) + "\n" +
      "Out1 becomes (" + num(r0.after1[0]) + ", " + num(r0.after1[1]) + ", " + num(r0.after1[2]) + ")\n" +
      "net2 = " + num(r0.before2[0]) + "(0) + " + num(r0.before2[1]) + "(0) + " + num(r0.before2[2]) + "(1) = " + num(r0.n2) + "  ->  y2 = 0, t2 = 1, e2 = " + sign(r0.e2) + ", dwb2 = " + sign(q.eta * r0.e2) + "</div>";
    h += '<p class="small muted">Only the bias moves on this pattern: both inputs are zero, so a weight multiplied by an input of zero gets no update. That is the delta rule at work, and it is why the first epoch is slow.</p>';

    sim.epochs.forEach(function (E) {
      h += '<h3>Epoch ' + E.ep + (E.ep === 1 ? "" : " (weights carried over from epoch " + (E.ep - 1) + ")") + "</h3>";
      h += '<p class="small">Start of epoch: Out1 = (' + E.startW1.map(function (v) { return num(v); }).join(", ") +
        "), Out2 = (" + E.startW2.map(function (v) { return num(v); }).join(", ") + ")</p>";
      h += '<div class="scrollx"><table><tr><th>Pattern</th><th>(t1, t2)</th><th>net1</th><th>y1</th><th>net2</th><th>y2</th><th>Update on Out1</th><th>Update on Out2</th></tr>';
      E.rows.forEach(function (r) {
        h += "<tr><td class=\"num\">(" + r.x[0] + ", " + r.x[1] + ")</td><td class=\"num\">(" + r.t[0] + ", " + r.t[1] + ")</td>" +
          '<td class="num">' + num(r.n1) + "</td><td>" + r.y1 + (r.y1 === r.t[0] ? ' <span class="ok">&#10003;</span>' : ' <span class="bad">&#10007;</span>') + "</td>" +
          '<td class="num">' + num(r.n2) + "</td><td>" + r.y2 + (r.y2 === r.t[1] ? ' <span class="ok">&#10003;</span>' : ' <span class="bad">&#10007;</span>') + "</td>" +
          "<td>" + updText(r.before1, r.after1, ["w11", "w21", "wb1"]) + "</td>" +
          "<td>" + updText(r.before2, r.after2, ["w12", "w22", "wb2"]) + "</td></tr>";
      });
      h += "</table></div>";
      h += '<p class="answer">After epoch ' + E.ep + ": Out1 = (" + E.endW1.map(function (v) { return num(v); }).join(", ") +
        "), Out2 = (" + E.endW2.map(function (v) { return num(v); }).join(", ") + ") &middot; " +
        (E.updates === 0 ? "no weight changed, so training stops here." : E.updates + " weight updates applied.") + "</p>";
    });

    h += "<h3>Final weights</h3>";
    h += '<table><tr><th></th><th>w from x1</th><th>w from x2</th><th>w from bias</th></tr>';
    h += "<tr><td><b>Output 1</b></td><td class=\"num\">w11 = " + num(sim.W1[0]) + "</td><td class=\"num\">w21 = " + num(sim.W1[1]) + "</td><td class=\"num\">wb1 = " + num(sim.W1[2]) + "</td></tr>";
    h += "<tr><td><b>Output 2</b></td><td class=\"num\">w12 = " + num(sim.W2[0]) + "</td><td class=\"num\">w22 = " + num(sim.W2[1]) + "</td><td class=\"num\">wb2 = " + num(sim.W2[2]) + "</td></tr>";
    h += "</table>";

    h += "<h3>Check: what each output now computes</h3>";
    h += "<p>Output 1 fires when " + num(sim.W1[0]) + "x1 " + sign(sim.W1[1]) + "x2 " + sign(sim.W1[2]) + " &ge; " + num(sim.T1) +
      ", which rearranges to " + ruleX2(sim.W1, sim.T1) + ".";
    h += " Output 2 fires when " + num(sim.W2[0]) + "x1 " + sign(sim.W2[1]) + "x2 " + sign(sim.W2[2]) + " &ge; " + num(sim.T2) +
      ", which rearranges to " + ruleScaled(sim.W2, sim.T2) + ".</p>";
    h += '<div class="scrollx"><table><tr><th>(x1, x2)</th><th>net1</th><th>y1</th><th>t1</th><th>net2</th><th>y2</th><th>t2</th><th></th></tr>';
    var allok = true;
    q.data.forEach(function (r) {
      var n1 = sim.W1[0] * r.x[0] + sim.W1[1] * r.x[1] + sim.W1[2];
      var n2 = sim.W2[0] * r.x[0] + sim.W2[1] * r.x[1] + sim.W2[2];
      var y1 = n1 >= sim.T1 ? 1 : 0, y2 = n2 >= sim.T2 ? 1 : 0;
      var ok = y1 === r.t[0] && y2 === r.t[1];
      if (!ok) allok = false;
      h += "<tr><td class=\"num\">(" + r.x[0] + ", " + r.x[1] + ")</td><td class=\"num\">" + num(n1) + "</td><td>" + y1 + "</td><td>" + r.t[0] +
        "</td><td class=\"num\">" + num(n2) + "</td><td>" + y2 + "</td><td>" + r.t[1] + "</td><td>" + (ok ? '<span class="pill good">ok</span>' : '<span class="pill bad">wrong</span>') + "</td></tr>";
    });
    h += "</table></div>";
    h += '<p class="' + (allok ? "answer" : "bad") + '">' + (allok ? "All four patterns are reproduced by the trained network." : "Something is off, check the table above.") + "</p>";
    host.innerHTML = h;
  }

  /* ---------------- Question 2 ---------------- */
  function renderQ2(host) {
    var q = EXAM.q2, X = q.X, K = q.K, S = q.stride, P = q.padding;
    var N = X.length, F = K.length;
    var O = Math.floor((N + 2 * P - F) / S) + 1;
    var h = "";
    h += '<div class="panel"><div class="q2maps">';
    h += '<div><p class="small muted">Input feature map X (' + N + "&times;" + N + ")</p>" + matrix(X, { colhead: true, rowhead: true, hi: [], neg: false }) + "</div>";
    h += '<div><p class="small muted">Kernel K (' + F + "&times;" + F + ")</p>" + matrix(K, { colhead: true, rowhead: true, neg: true }) + "</div>";
    h += "</div></div>";

    h += "<h3>Output size</h3>";
    h += '<div class="work">O = floor((N + 2P - F) / S) + 1\n  = floor((' + N + " + 2(" + P + ") - " + F + ") / " + S + ") + 1\n  = floor(" + (N + 2 * P - F) + " / " + S + ") + 1\n  = " + Math.floor((N + 2 * P - F) / S) + " + 1\n  = " + O + "</div>";
    var starts = [];
    for (var s = 0; s + F <= N; s += S) starts.push(s);
    h += "<p>With stride " + S + " the window's top-left corner can only sit at " + starts.map(function (v) { return v + 1; }).join(", ") + " in each direction, giving " + O + "&times;" + O + " windows.</p>";

    h += "<h3>All nine windows, every multiply-add written out</h3>";
    var pre = [], idx = 0;
    for (var ri = 0; ri < starts.length; ri++) {
      pre.push([]);
      for (var ci = 0; ci < starts.length; ci++) {
        var r0 = starts[ri], c0 = starts[ci];
        var win = [], terms = [], termsHtml = [], sum = 0;
        for (var i = 0; i < F; i++) {
          win.push([]);
          for (var j = 0; j < F; j++) {
            var xv = X[r0 + i][c0 + j], kv = K[i][j];
            win[i].push(xv);
            sum += xv * kv;
            terms.push({ x: xv, k: kv, p: xv * kv });
          }
        }
        pre[ri].push(sum);
        idx++;
        var prodLine = terms.map(function (t) { return t.x + "(" + num(t.k) + ")"; }).join(" + ");
        var sumLine = terms.map(function (t) { return num(t.p); }).join(" + ");
        h += '<div class="winbox">';
        h += '<p class="winhead">Window ' + idx + ": rows " + (r0 + 1) + "&ndash;" + (r0 + F) + ", columns " + (c0 + 1) + "&ndash;" + (c0 + F) + "</p>";
        h += '<div class="winrow">' + matrix(win, { neg: true }) + "<span class=\"times\">&otimes;</span>" + matrix(K, { neg: true }) + "</div>";
        h += '<div class="work">' + prodLine + "\n= " + sumLine + "\n= " + num(sum) + "</div>";
        h += '<p class="small">Activation: ReLU(' + num(sum) + ") = max(0, " + num(sum) + ") = <b>" + num(Math.max(0, sum)) + "</b></p>";
        h += "</div>";
      }
    }
    h += "<h3>Before the activation</h3>" + matrix(pre, { neg: true, fmt: function (v) { return num(v); } });
    h += "<h3>After ReLU</h3>" + matrix(pre.map(function (row) { return row.map(function (v) { return Math.max(0, v); }); }), { zero: true, fmt: function (v) { return num(v); } });
    h += "<h3>Final output (" + O + "&times;" + O + ")</h3>";
    h += '<p class="answer">' + pre.map(function (row) { return "[" + row.map(function (v) { return num(Math.max(0, v)); }).join(", ") + "]"; }).join(", ") + "</p>";
    var mn = Math.min.apply(null, [].concat.apply([], pre));
    var nneg = [].concat.apply([], pre).filter(function (v) { return v < 0; }).length;
    h += "<p>" + (nneg === 1 ? "Exactly one window comes out negative (" + num(mn) + "), and ReLU turns it into 0. " : nneg + " windows come out negative, and ReLU turns each into 0. ") +
      "Every other cell is already positive, so the activation changes nothing there.</p>";
    host.innerHTML = h;
  }

  /* ---------------- Question 3: the quiz ---------------- */
  function renderMCQ(host) {
    var h = "";
    h += '<div class="quizbar"><span id="qscore">0 answered, 0 right</span><button class="btn ghost small" id="qreset">Reset answers</button></div>';
    EXAM.mcq.forEach(function (item, qi) {
      h += '<div class="qcard" id="q' + item.n + '">';
      h += '<p class="qnum">MCQ ' + item.n + '</p>';
      h += '<p class="qtext">' + item.q + "</p>";
      h += '<div class="opts">';
      item.opts.forEach(function (o, oi) {
        h += '<button class="opt" data-q="' + qi + '" data-o="' + oi + '"><b>' + "ABCD"[oi] + ".</b> " + o + "</button>";
      });
      h += "</div>";
      h += '<div class="feedback"></div>';
      h += '<div class="revealwrap"><button class="btn ghost small reveal" data-q="' + qi + '">Show full solution</button></div>';
      h += '<div class="solution" hidden>' + item.sol + '<h4>Why the other options fail</h4><ul class="why">' +
        item.why.map(function (w, wi) { return "<li" + (wi === item.ans ? ' class="right"' : "") + "><b>" + "ABCD"[wi] + ".</b> " + w + "</li>"; }).join("") + "</ul></div>";
      h += "</div>";
    });
    host.innerHTML = h;

    var answered = {}, right = 0;
    function score() {
      var n = Object.keys(answered).length, r = 0;
      Object.keys(answered).forEach(function (k) { if (answered[k]) r++; });
      document.getElementById("qscore").textContent = n + " answered, " + r + " right";
    }
    host.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("button") : null;
      if (!b) return;
      if (b.classList.contains("opt")) {
        var qi = +b.getAttribute("data-q"), oi = +b.getAttribute("data-o");
        var item = EXAM.mcq[qi], card = b.closest(".qcard");
        if (card.getAttribute("data-locked") === "1") return;
        card.setAttribute("data-locked", "1");
        var opts = card.querySelectorAll(".opt");
        opts.forEach(function (o, i) {
          o.disabled = true;
          if (i === item.ans) o.classList.add("correct");
          else if (i === oi) o.classList.add("wrong");
        });
        var fb = card.querySelector(".feedback");
        fb.className = "feedback show " + (oi === item.ans ? "ok" : "no");
        fb.innerHTML = oi === item.ans
          ? "<b>Right.</b> " + "ABCD"[item.ans] + " is the answer. Open the full solution below to see the arithmetic, and why the other three cannot work."
          : "<b>Not quite.</b> You picked " + "ABCD"[oi] + ", the answer is <b>" + "ABCD"[item.ans] + "</b>. The full solution below shows where the other route goes wrong.";
        answered[qi] = oi === item.ans;
        score();
        if (item.n === 3 && oi !== item.ans) {
          fb.innerHTML += ' <span class="muted">(This one is the trap: the paper\'s own key marks A, and A is wrong.)</span>';
        }
      }
      if (b.classList.contains("reveal")) {
        var qj = +b.getAttribute("data-q");
        var sol = b.closest(".qcard").querySelector(".solution");
        var open = !sol.hidden;
        sol.hidden = open;
        b.textContent = open ? "Show full solution" : "Hide full solution";
      }
      if (b.id === "qreset") {
        document.querySelectorAll(".qcard").forEach(function (c) {
          c.removeAttribute("data-locked");
          c.querySelector(".feedback").className = "feedback";
          c.querySelector(".feedback").innerHTML = "";
          c.querySelectorAll(".opt").forEach(function (o) { o.disabled = false; o.classList.remove("correct", "wrong"); });
          var s = c.querySelector(".solution"); s.hidden = true;
          c.querySelector(".reveal").textContent = "Show full solution";
        });
        answered = {}; score();
      }
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    var a = document.getElementById("q1body"), b = document.getElementById("q2body"), c = document.getElementById("mcqbody");
    if (a) renderQ1(a);
    if (b) renderQ2(b);
    if (c) renderMCQ(c);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
