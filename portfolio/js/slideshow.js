/* slideshow.js
   Cycles the slides inside any .slideshow element.
   - Auto-advances every 5 seconds, with a Pause/Play button
   - Pauses while hovered or focused, and never autoplays for
     visitors who have "reduce motion" turned on
   - Previous/Next buttons, dot buttons, and left/right arrow keys
   To add or remove photos, add or remove <figure class="slide"> blocks
   in the HTML. The dots build themselves. */
(function () {
  document.querySelectorAll(".slideshow").forEach(function (show) {
    var slides = Array.prototype.slice.call(show.querySelectorAll(".slide"));
    if (slides.length < 2) return;

    var dotsWrap = show.querySelector(".slideshow__dots");
    var prevBtn = show.querySelector("[data-slide-prev]");
    var nextBtn = show.querySelector("[data-slide-next]");
    var playBtn = show.querySelector("[data-slide-toggle]");
    var status = show.querySelector(".slideshow__status");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var current = 0;
    var timer = null;
    var playing = !reduceMotion;
    var hovering = false;

    var dots = slides.map(function (_, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "slideshow__dot";
      d.setAttribute("aria-label", "Show photo " + (i + 1) + " of " + slides.length);
      d.addEventListener("click", function () { go(i); });
      dotsWrap.appendChild(d);
      return d;
    });

    function go(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        var on = n === current;
        s.classList.toggle("is-active", on);
        s.setAttribute("aria-hidden", on ? "false" : "true");
      });
      dots.forEach(function (d, n) {
        if (n === current) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      if (status) status.textContent = "Photo " + (current + 1) + " of " + slides.length;
    }

    function tick() { if (!hovering) go(current + 1); }

    function setPlaying(on) {
      playing = on;
      clearInterval(timer);
      if (on) timer = setInterval(tick, 5000);
      playBtn.textContent = on ? "Pause" : "Play";
      playBtn.setAttribute("aria-label", on ? "Pause slideshow" : "Play slideshow");
      show.setAttribute("aria-live", on ? "off" : "polite");
    }

    prevBtn.addEventListener("click", function () { go(current - 1); });
    nextBtn.addEventListener("click", function () { go(current + 1); });
    playBtn.addEventListener("click", function () { setPlaying(!playing); });

    show.addEventListener("mouseenter", function () { hovering = true; });
    show.addEventListener("mouseleave", function () { hovering = false; });
    show.addEventListener("focusin", function () { hovering = true; });
    show.addEventListener("focusout", function () { hovering = false; });
    show.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(current - 1); e.preventDefault(); }
      if (e.key === "ArrowRight") { go(current + 1); e.preventDefault(); }
    });

    go(0);
    setPlaying(playing);
  });
})();
