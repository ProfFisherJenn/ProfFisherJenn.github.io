/* project.js
   Builds every case study and project page from data/work.js, so they all
   share one short layout.

   A page picks its item with <main id="project" data-id="..."> or ?id=...

   Item fields used here (all optional except title):
     summary  one or two sentences under the title (falls back to caption)
     base     image folder for this item (default images/projects/<id>/)
     hero     cover image file inside base (default: the tile image)
     meta     [{ label, value }]
     stats    [{ num, label }]
     story    [{ label, heading, text, bullets, columns, images, ads, quote }]
                columns  [{ label, heading, text }]   a beige band, side by side
                text     a string or list of paragraphs
                bullets  list of strings; **bold** works
                images   [{ file, caption, alt, ratio, size }]
                ads      [{ src, w, h, label }]   live HTML5 ads at real size
                quote    { text, by }
     links    [{ label, url }]   buttons
     next     { label, url }     link at the end (default: the next case study)
*/
(function () {
  var SITE = window.SITE, U = window.SITE_UTIL;
  var main = document.getElementById("project");
  if (!SITE || !U || !main) return;

  var id = main.getAttribute("data-id") || new URLSearchParams(location.search).get("id");
  var item = SITE.ITEMS.filter(function (i) { return i.id === id; })[0];
  var el = U.el;

  if (!item || (item.status !== "live" && !U.dev)) {
    main.innerHTML = '<div class="wrap cs-header"><h1 class="cs-title">Project not found</h1>' +
      '<p><a href="' + U.path("index.html#work") + '">Back to all work</a></p></div>';
    return;
  }

  var base = item.base || "images/projects/" + item.id + "/";
  /* Opening with #section scrolls to it once the page is built */
  setTimeout(function () { if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); } }, 0);
  document.title = item.title + " · Jennifer Fisher";

  /* **bold** and TODO highlighting inside a line of text */
  function rich(node, t) {
    t.split(/(\*\*[^*]+\*\*)/).forEach(function (bit) {
      if (!bit) return;
      if (/^\*\*/.test(bit)) { node.appendChild(el("strong", null, bit.slice(2, -2))); return; }
      var i = bit.indexOf("TODO");
      if (i < 0) { node.appendChild(document.createTextNode(bit)); return; }
      if (i > 0) node.appendChild(document.createTextNode(bit.slice(0, i)));
      node.appendChild(el("span", "todo", bit.slice(i)));
    });
    return node;
  }
  function figure(src, file, size, alt, caption, ratio) {
    var f = el("figure", "media zoomable r-" + (ratio || "4x3"));
    f.setAttribute("data-file", file);
    f.setAttribute("data-size", size);
    var img = el("img");
    img.src = U.path(src);
    img.alt = alt || "";
    img.loading = "lazy";
    img.addEventListener("error", function () { f.classList.add("is-missing"); });
    f.appendChild(img);
    if (caption) f.appendChild(rich(el("figcaption"), caption));
    return f;
  }
  function wrap(cls) { return el("div", "wrap" + (cls ? " " + cls : "")); }
  function gridFor(n) { return n >= 4 ? "grid-4" : n === 3 ? "grid-3" : n === 2 ? "grid-2" : "project-single"; }
  function addScript(file) {
    var s = document.createElement("script");
    s.src = U.path(file);
    document.body.appendChild(s);
  }

  /* ---------- Header ---------- */
  var header = el("header", "cs-header");
  var hw = wrap();
  var back = el("a", "back-link", "← All case studies");
  back.href = U.keepDev(U.path("index.html#work"));
  hw.appendChild(back);
  hw.appendChild(el("p", "eyebrow", (item.tags || []).map(function (t) { return U.tagLabel[t] || t; }).join(" · ")));
  hw.appendChild(el("h1", "cs-title", item.title));
  hw.appendChild(rich(el("p", "cs-subtitle"), item.summary || item.caption));
  if (item.meta && item.meta.length) {
    var dl = el("dl", "cs-meta");
    item.meta.forEach(function (m) {
      var d = el("div");
      d.appendChild(el("dt", null, m.label));
      d.appendChild(rich(el("dd"), m.value));
      dl.appendChild(d);
    });
    hw.appendChild(dl);
  }
  if (item.links && item.links.length) {
    var top = el("div", "case-actions");
    item.links.forEach(function (l) {
      if (!l.url || l.url === "TODO") return;
      var a = el("a", "button button-primary", l.label + " ↗");
      a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      top.appendChild(a);
    });
    hw.appendChild(top);
  }
  var heroSrc = item.hero ? base + item.hero : (item.image || "images/tiles/" + item.id + ".jpg");
  var hero = figure(heroSrc, heroSrc.split("/").pop(), item.heroSize || "1200 × 900", item.heroAlt || item.title, null, item.heroRatio || "4x3");
  var frame = el("div", "hero-frame");
  frame.appendChild(hero);
  var fc = el("div", "frame-caption");
  fc.appendChild(el("span", null, item.title));
  var s0 = (item.stats || [])[0];
  fc.appendChild(el("span", null, s0 ? (s0.num + " " + s0.label).replace(/TODO.*$/, "").trim() : ""));
  frame.appendChild(fc);
  hw.appendChild(frame);
  header.appendChild(hw);
  main.appendChild(header);

  /* ---------- Numbers ---------- */
  if (item.stats && item.stats.length) {
    var band = el("section", "cs-section project-stats");
    band.setAttribute("aria-label", "Results");
    var bw = wrap();
    var ul = el("ul", "stats");
    item.stats.forEach(function (s) {
      var li = el("li");
      li.appendChild(el("span", "stats__num", s.num));
      li.appendChild(rich(el("span", "stats__label"), s.label));
      ul.appendChild(li);
    });
    bw.appendChild(ul);
    band.appendChild(bw);
    main.appendChild(band);
  }

  /* ---------- Story ---------- */
  var hasAds = false;
  (item.story || []).forEach(function (part, i) {
    var sec = el("section", "cs-section project-part" + (i % 2 ? " cs-section--tint" : ""));
    if (part.id) sec.id = part.id;
    if (part.tags && part.tags.length) {
      var sk = el("p", "project-skills");
      sk.textContent = part.tags.map(function (t) { return U.tagLabel[t] || t; }).join(" · ");
      part._skills = sk;
    }
    var sw = wrap();
    var text = el("div", "measure");
    if (part.label) text.appendChild(el("p", "section-label", part.label));
    if (part.heading) text.appendChild(el("h2", "project-heading", part.heading));
    if (part._skills) text.appendChild(part._skills);
    [].concat(part.text || []).forEach(function (t) { text.appendChild(rich(el("p"), t)); });
    if (part.bullets && part.bullets.length) {
      var list = el("ul", "project-bullets");
      part.bullets.forEach(function (b) { list.appendChild(rich(el("li"), b)); });
      text.appendChild(list);
    }
    if (part.columns && part.columns.length) {
      part._columns = el("div", "columns-band");
      part.columns.forEach(function (c) {
        var col = el("div");
        if (c.label) col.appendChild(el("span", "label", c.label));
        if (c.heading) col.appendChild(el("h3", null, c.heading));
        [].concat(c.text || []).forEach(function (t) { col.appendChild(rich(el("p"), t)); });
        part._columns.appendChild(col);
      });
    }
    if (part.quote) {
      var q = el("blockquote", "student-quote");
      q.appendChild(rich(el("p"), "“" + part.quote.text + "”"));
      if (part.quote.by) q.appendChild(el("footer", null, part.quote.by));
      text.appendChild(q);
    }
    sw.appendChild(text);
    if (part._columns) sw.appendChild(part._columns);

    if (part.images && part.images.length) {
      var g = el("div", "project-grid " + gridFor(part.images.length));
      part.images.forEach(function (im) {
        g.appendChild(figure(im.src || base + im.file, im.file || im.src.split("/").pop(), im.size || "1600 × 1200", im.alt, im.caption, im.ratio));
      });
      sw.appendChild(g);
    }
    if (part.ads && part.ads.length) {
      hasAds = true;
      var ag = el("div", "ad-gallery");
      part.ads.forEach(function (a) {
        var f = el("figure", a.w >= 600 ? "ad-wide" : "");
        f.setAttribute("data-ad", U.path(a.src));
        f.setAttribute("data-w", a.w);
        f.setAttribute("data-h", a.h);
        f.appendChild(el("figcaption", null, a.label || a.w + "×" + a.h));
        ag.appendChild(f);
      });
      sw.appendChild(ag);
    }
    sec.appendChild(sw);
    main.appendChild(sec);
  });

  /* ---------- Next ---------- */
  var list = U.cases(), at = list.indexOf(item);
  var after = at > -1 && list.length > 1 ? list[(at + 1) % list.length] : null;
  var next = item.next || (after ? { label: "Next: " + after.title, url: after.url } : { label: "Back to all work", url: "index.html#work" });
  var end = el("section", "cs-section");
  var ew = wrap();
  var card = el("div", "next-card");
  var t = el("div");
  t.appendChild(el("span", "label", "Continue exploring"));
  t.appendChild(el("h2", null, next.label.replace(/^Next: /, "")));
  card.appendChild(t);
  var a = el("a", "button button-primary", "Next case study →");
  a.href = U.keepDev(U.path(next.url));
  card.appendChild(a);
  ew.appendChild(card);
  end.appendChild(ew);
  main.appendChild(end);

  addScript("js/lightbox.js");
  if (hasAds) addScript("js/ad-gallery.js");
})();
