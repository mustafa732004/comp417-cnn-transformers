/* mock.js - renders the mock paper page: reveal per solution, MCQ quiz with per-option explanations. */
(function () {
  "use strict";
  function h(id, s) { var e = document.getElementById(id); if (e) e.innerHTML = s; return e; }
  function render() {
    h("q1", MOCK.q1_text);
    h("q2", MOCK.q2_text);
    var sol = "";
    sol += '<div class="solwrap"><button class="btn ghost small toggle" data-t="s1">Show solution</button>' +
           '<div class="solbox" id="s1" hidden>' + MOCK.q1_sol + "</div></div>";
    h("q1sol", sol);
    sol = '<div class="solwrap"><button class="btn ghost small toggle" data-t="s2">Show solution</button>' +
          '<div class="solbox" id="s2" hidden>' + MOCK.q2_sol + "</div></div>";
    h("q2sol", sol);
    var m = "";
    m += '<div class="quizbar"><span id="qscore">0 answered, 0 right</span>' +
         '<button class="btn ghost small" id="qreset">Reset answers</button></div>';
    MOCK.mcq.forEach(function (item, qi) {
      m += '<div class="qcard" id="q' + item.n + '"><p class="qnum">MCQ ' + item.n + "</p>";
      m += '<p class="qtext">' + item.q + "</p><div class=\"opts\">";
      item.opts.forEach(function (o, oi) {
        m += '<button class="opt" data-q="' + qi + '" data-o="' + oi + '"><b>' + "ABCD"[oi] + ".</b> " + o + "</button>";
      });
      m += '</div><div class="feedback"></div>';
      m += '<div class="revealwrap"><button class="btn ghost small reveal" data-q="' + qi + '">Show explanation</button></div>';
      m += '<div class="solution" hidden><p><b>Answer: ' + "ABCD"[item.ans] + "</b></p><div class=\"work\">" + item.sol + "</div>" +
           "<h4>Why the other options fail</h4><ul class=\"why\">" +
           item.why.map(function (w, wi) { return "<li" + (wi === item.ans ? ' class="right"' : "") + "><b>" + "ABCD"[wi] + ".</b> " + w + "</li>"; }).join("") +
           "</ul></div></div>";
    });
    h("mcqbody", m);
    var key = "";
    MOCK.mcq.forEach(function (x) { key += '<div class="keycell"><b>MCQ ' + x.n + "</b><span>" + "ABCD"[x.ans] + "</span></div>"; });
    h("keygrid", key);
    var answered = {};
    function score() {
      var n = 0, r = 0;
      Object.keys(answered).forEach(function (k) { n++; if (answered[k]) r++; });
      var e = document.getElementById("qscore"); if (e) e.textContent = n + " answered, " + r + " right";
    }
    document.body.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("button") : null; if (!b) return;
      if (b.classList.contains("toggle")) {
        var box = document.getElementById(b.getAttribute("data-t"));
        var open = !box.hidden; box.hidden = open;
        b.textContent = open ? "Show solution" : "Hide solution";
      }
      if (b.classList.contains("opt")) {
        var qi = +b.getAttribute("data-q"), oi = +b.getAttribute("data-o");
        var item = MOCK.mcq[qi], card = b.closest(".qcard");
        if (card.getAttribute("data-locked") === "1") return;
        card.setAttribute("data-locked", "1");
        card.querySelectorAll(".opt").forEach(function (o, i) {
          o.disabled = true;
          if (i === item.ans) o.classList.add("correct"); else if (i === oi) o.classList.add("wrong");
        });
        var fb = card.querySelector(".feedback");
        fb.className = "feedback show " + (oi === item.ans ? "ok" : "no");
        fb.innerHTML = oi === item.ans
          ? "<b>Right.</b> Open the explanation to see the working and why the other three fail."
          : "<b>Not quite.</b> You picked " + "ABCD"[oi] + ", the answer is <b>" + "ABCD"[item.ans] + "</b>.";
        answered[qi] = oi === item.ans; score();
      }
      if (b.classList.contains("reveal")) {
        var sol2 = b.closest(".qcard").querySelector(".solution");
        var op = !sol2.hidden; sol2.hidden = op;
        b.textContent = op ? "Show explanation" : "Hide explanation";
      }
      if (b.id === "qreset") {
        document.querySelectorAll(".qcard").forEach(function (c) {
          c.removeAttribute("data-locked");
          var f = c.querySelector(".feedback"); f.className = "feedback"; f.innerHTML = "";
          c.querySelectorAll(".opt").forEach(function (o) { o.disabled = false; o.classList.remove("correct", "wrong"); });
          var s = c.querySelector(".solution"); s.hidden = true;
          c.querySelector(".reveal").textContent = "Show explanation";
        });
        answered = {}; score();
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
