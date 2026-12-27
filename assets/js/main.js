/* AI Stack Review - small progressive enhancements. Pages work without JS. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // Translated pages (/de/, /es/ ...) set window.I18N_STRINGS (tools/i18n.mjs); English pages keep English.
  var I18N = window.I18N_STRINGS || {};
  function t(s, v) {
    var o = Object.prototype.hasOwnProperty.call(I18N, s) ? I18N[s] : s;
    return v ? o.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }) : o;
  }

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Weighted score calculator.
  // A scorecard table has class "scorecard". Each scored row has
  // data-weight (percent) and a td.score holding a number 1-10, or left blank.
  // The total only shows when every row has a score, so a partial test
  // never produces a misleading number.
  var cards = document.querySelectorAll("table.scorecard");
  Array.prototype.forEach.call(cards, function (table) {
    var rows = table.querySelectorAll("tr[data-weight]");
    var total = 0, weightSum = 0, complete = rows.length > 0;
    Array.prototype.forEach.call(rows, function (row) {
      var w = parseFloat(row.getAttribute("data-weight"));
      var cell = row.querySelector("td.score");
      var v = cell ? parseFloat(cell.textContent) : NaN;
      if (isNaN(v) || v < 1 || v > 10) { complete = false; return; }
      total += v * w;
      weightSum += w;
    });
    var out = table.parentNode.parentNode.querySelector(".score-total");
    if (!out) return;
    if (complete && weightSum > 0) {
      out.textContent = t("Weighted score: {score} / 10", { score: (total / weightSum).toFixed(1) });
    } else {
      out.textContent = t("Not scored yet. Scores are added only after the author finishes hands-on testing.");
    }
  });
})();
