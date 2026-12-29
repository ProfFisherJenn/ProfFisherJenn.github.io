/* ad-gallery.js
   Each <figure data-ad="ads/728x90/index.html" data-w="728" data-h="90">
   gets a real-size iframe of that published Animate ad.
   If the ad's folder hasn't been added yet, a labeled placeholder
   shows the folder name instead (on the live site only; when the page
   is opened straight from your computer, the iframe is always tried). */
(function () {
  document.querySelectorAll("figure[data-ad]").forEach(function (fig) {
    var src = fig.getAttribute("data-ad");
    var w = fig.getAttribute("data-w");
    var h = fig.getAttribute("data-h");
    var label = w + "×" + h;

    function frame() {
      var f = document.createElement("iframe");
      f.src = src;
      f.width = w;
      f.height = h;
      f.setAttribute("scrolling", "no");
      f.setAttribute("loading", "lazy");
      f.title = label + " animated ad";
      fig.insertBefore(f, fig.firstChild);
    }
    function missing() {
      var d = document.createElement("div");
      d.className = "ad-missing";
      d.style.width = w + "px";
      d.style.height = h + "px";
      d.textContent = "Add the ads/" + label.replace("×", "x") + "/ folder";
      fig.insertBefore(d, fig.firstChild);
    }

    if (location.protocol === "file:" || !window.fetch) { frame(); return; }
    fetch(src, { method: "HEAD" })
      .then(function (r) { if (r.ok) frame(); else missing(); })
      .catch(frame);
  });
})();
