/* tiles.js
   Builds the home page grid of case studies and the skill filter.

   On a page:
     <body data-root="">                path from this page to the site root
     <div data-filters="work"></div>    skill buttons
     <div data-tiles="work"></div>      case study cards

   Filtering by a skill shows every case study that uses it, and under each
   card, links straight to the sections of that case study tagged with it.

   URL options
     ?view=ops         open with a skill (or a role preset) selected
     ?dev=1            also show items with status "planned" (marked)
*/
(function () {
  var SITE = window.SITE;
  if (!SITE) return;

  var root = document.body.getAttribute("data-root") || "";
  var params = new URLSearchParams(location.search);
  var dev = params.get("dev") === "1";
  var tagLabel = {};
  SITE.TAGS.forEach(function (t) { tagLabel[t.id] = t.label; });

  function visible(item) { return item.status === "live" || dev; }
  function path(p) { return /^(https?:)?\/\//.test(p) ? p : root + p; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function keepDev(url) {
    if (!dev) return url;
    var hash = "";
    var i = url.indexOf("#");
    if (i > -1) { hash = url.slice(i); url = url.slice(0, i); }
    return url + (url.indexOf("?") > -1 ? "&" : "?") + "dev=1" + hash;
  }
  /* Every tag used anywhere in a case study: its own tags plus its sections' */
  function allTags(item) {
    var t = (item.tags || []).slice();
    (item.story || []).forEach(function (p) {
      (p.tags || []).forEach(function (x) { if (t.indexOf(x) < 0) t.push(x); });
    });
    return t;
  }
  function cases() {
    return SITE.ITEMS.filter(function (i) { return i.depth === "case" && visible(i); })
      .sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
  }
  window.SITE_UTIL = { root: root, dev: dev, path: path, el: el, keepDev: keepDev, tagLabel: tagLabel, cases: cases };

  function card(item) {
    var c = el("article", "tile tile--project" + (item.status !== "live" ? " tile--planned" : ""));
    c.setAttribute("data-tags", allTags(item).join(" "));

    var src = item.image || "images/tiles/" + item.id + ".jpg";
    var fig = el("figure", "media tile__media r-4x3");
    fig.setAttribute("data-file", src.split("/").pop());
    fig.setAttribute("data-size", "1200 × 900");
    var img = el("img");
    img.src = path(src);
    img.alt = "";
    img.loading = "lazy";
    img.addEventListener("error", function () { fig.classList.add("is-missing"); });
    fig.appendChild(img);
    c.appendChild(fig);

    var text = el("div", "tile__text");
    text.appendChild(el("p", "tile__eyebrow", (item.tags || []).slice(0, 2).map(function (t) { return tagLabel[t] || t; }).join(" · ")));
    var h = el("h3", "tile__title");
    var a = el("a", "tile__link", item.title);
    a.href = keepDev(path(item.url));
    h.appendChild(a);
    text.appendChild(h);
    text.appendChild(el("p", "tile__caption", item.caption));
    var matches = el("p", "tile__matches");
    matches.hidden = true;
    text.appendChild(matches);
    var foot = el("div", "tile__foot");
    var s0 = (item.stats || [])[0];
    foot.appendChild(el("span", null, s0 ? s0.num + " " + s0.label.replace(/TODO.*$/, "").trim() : ""));
    foot.appendChild(el("span", "tile__go", "Inspect case study →"));
    text.appendChild(foot);
    if (item.status !== "live") text.appendChild(el("p", "tile__dev", "Planned: hidden on the live site"));
    c.appendChild(text);

    c.addEventListener("click", function (e) { if (!e.target.closest("a, button")) a.click(); });

    c._showMatches = function (want) {
      matches.innerHTML = "";
      if (!want) { matches.hidden = true; return; }
      var parts = (item.story || []).filter(function (p) {
        return p.id && (p.tags || []).some(function (t) { return want.indexOf(t) > -1; });
      });
      if (!parts.length) { matches.hidden = true; return; }
      matches.appendChild(document.createTextNode("See: "));
      parts.forEach(function (p, i) {
        if (i) matches.appendChild(document.createTextNode(" · "));
        var l = el("a", null, p.heading);
        l.href = keepDev(path(item.url) + "#" + p.id);
        matches.appendChild(l);
      });
      matches.hidden = false;
    };
    return c;
  }

  document.querySelectorAll("[data-tiles]").forEach(function (grid) {
    var name = grid.getAttribute("data-tiles");
    var items = cases();
    grid.classList.add("tiles");
    grid.innerHTML = "";
    var cards = items.map(function (i) { var c = card(i); grid.appendChild(c); return c; });

    var bar = document.querySelector('[data-filters="' + name + '"]');
    if (!bar) return;
    var used = {};
    items.forEach(function (i) { allTags(i).forEach(function (t) { used[t] = true; }); });
    var options = [{ id: "all", label: "All" }].concat(SITE.TAGS.filter(function (t) { return used[t.id]; }));

    bar.classList.add("filters");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Filter case studies by skill");
    bar.innerHTML = "";
    var status = el("p", "filters__status");
    status.setAttribute("aria-live", "polite");
    var buttons = options.map(function (o) {
      var b = el("button", "filter", o.label);
      b.type = "button";
      b.setAttribute("data-filter", o.id);
      b.addEventListener("click", function () { apply(o.id); });
      bar.appendChild(b);
      return b;
    });
    bar.parentNode.insertBefore(status, bar.nextSibling);

    function apply(view, quiet) {
      var preset = (SITE.PRESETS || []).filter(function (p) { return p.id === view; })[0];
      var want = preset ? preset.tags : (view === "all" || !used[view] ? null : [view]);
      var shown = 0;
      cards.forEach(function (c) {
        var tags = c.getAttribute("data-tags").split(" ");
        var on = !want || tags.some(function (t) { return want.indexOf(t) > -1; });
        c.hidden = !on;
        c._showMatches(on ? want : null);
        if (on) shown++;
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-filter") === (want ? view : "all") ? "true" : "false");
      });
      status.textContent = shown + (shown === 1 ? " case study" : " case studies") +
        (preset ? " for " + preset.label : "");
      if (!quiet) {
        var p = new URLSearchParams(location.search);
        if (!want) p.delete("view"); else p.set("view", view);
        var q = p.toString();
        history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
      }
    }
    apply(params.get("view") || "all", true);
  });

  if (dev) {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (/^(https?:|mailto:|#)/.test(href) || href.indexOf("dev=1") > -1) return;
      a.setAttribute("href", keepDev(href));
    });
    document.documentElement.classList.add("is-dev");
  }
})();
