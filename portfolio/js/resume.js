/* resume.js
   Shows one résumé version at a time, with buttons to switch.
   resume.html?v=ai opens the AI training version.
   Without JavaScript, both versions show, one after the other. */
(function () {
  var sw = document.querySelector(".resume-switch");
  var versions = document.querySelectorAll("article.resume");
  if (!sw || !versions.length) return;
  sw.hidden = false;
  var buttons = sw.querySelectorAll("button");
  function show(v, quiet) {
    versions.forEach(function (a) { a.hidden = a.id !== v; });
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-version") === v ? "true" : "false"); });
    if (!quiet) {
      var p = new URLSearchParams(location.search);
      if (v === "design") p.delete("v"); else p.set("v", v);
      var q = p.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
    }
  }
  buttons.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-version")); }); });
  var start = new URLSearchParams(location.search).get("v");
  show(start === "ai" ? "ai" : "design", true);
})();
