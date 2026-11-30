/* lightbox.js
   Any <figure class="media zoomable"> becomes click-to-enlarge.
   Opens the same image full size in a native <dialog>.
   Esc, the close button, or a click outside the image closes it.
   Skips figures whose image hasn't been added yet. */
(function () {
  var figures = document.querySelectorAll("figure.zoomable");
  if (!figures.length || typeof HTMLDialogElement === "undefined") return;

  var dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Enlarged image");
  dialog.innerHTML =
    '<button class="lightbox__close" type="button" aria-label="Close enlarged image">×</button>' +
    '<img class="lightbox__img" alt="">' +
    '<p class="lightbox__caption"></p>';
  document.body.appendChild(dialog);

  var bigImg = dialog.querySelector(".lightbox__img");
  var cap = dialog.querySelector(".lightbox__caption");
  var opener = null;

  function close() {
    dialog.close();
    if (opener) opener.focus();
  }

  dialog.querySelector(".lightbox__close").addEventListener("click", close);
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) close();
  });
  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("has-lightbox");
  });

  figures.forEach(function (fig) {
    var img = fig.querySelector("img");
    if (!img) return;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "zoom-btn";
    btn.setAttribute("aria-label", "Enlarge: " + (img.alt || "image"));
    img.parentNode.insertBefore(btn, img);
    btn.appendChild(img);

    btn.addEventListener("click", function () {
      if (fig.classList.contains("is-missing")) return;
      opener = btn;
      bigImg.src = img.currentSrc || img.src;
      bigImg.alt = img.alt;
      var fc = fig.querySelector("figcaption");
      cap.textContent = fc ? fc.textContent : "";
      document.documentElement.classList.add("has-lightbox");
      dialog.showModal();
    });
  });
})();
