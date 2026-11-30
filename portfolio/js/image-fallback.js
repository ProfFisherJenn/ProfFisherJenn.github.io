/* image-fallback.js
   Until a real image is in the images/ folder, its slot shows a labeled
   placeholder with the exact file name and export size it expects.
   Drop the image in with that name and the placeholder disappears.
   Safe to keep on the live site: it does nothing when images load. */
(function () {
  function markMissing(img) {
    var fig = img.closest(".media");
    if (fig) fig.classList.add("is-missing");
  }
  document.querySelectorAll(".media img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) {
      markMissing(img);
    } else {
      img.addEventListener("error", function () { markMissing(img); });
    }
  });
})();
