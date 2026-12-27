/* East Meets West Studio — client-side gallery & router
 * No build step, no dependencies. Works from any static host (or file://).
 */
(function () {
  "use strict";

  var DATA = window.EMW_DATA;
  if (!DATA) {
    return;
  }

  var CATEGORIES = DATA.categories;
  var CAT_BY_ID = {};
  CATEGORIES.forEach(function (cat) {
    CAT_BY_ID[cat.id] = cat;
  });

  var EMAIL = DATA.email;
  var main = document.getElementById("main");
  var header = document.getElementById("site-header");
  var nav = document.getElementById("primary-nav");
  var navToggle = document.querySelector(".nav-toggle");

  /* ---------- Helpers ---------- */

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function asset(path) {
    return path
      .split("/")
      .map(function (part) {
        return encodeURIComponent(part);
      })
      .join("/");
  }

  function thumbPath(cat, id) {
    return "images/x" + cat.fileKey + id + "S.jpg";
  }

  function fullPath(cat, id) {
    return "images/x" + cat.fileKey + id + ".jpg";
  }

  function mailto(subject) {
    return "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject);
  }

  /* ---------- Views ---------- */

  function categoryCard(cat) {
    var first = cat.works[0];
    return (
      '<a class="category-card" href="#/' +
      cat.id +
      '">' +
      '<span class="category-media">' +
      '<img src="' +
      asset(thumbPath(cat, first.id)) +
      '" alt="' +
      esc(first.alt) +
      '" loading="lazy">' +
      "</span>" +
      '<span class="category-body">' +
      '<span class="category-name">' +
      esc(cat.name) +
      "</span>" +
      '<span class="category-blurb">' +
      esc(cat.blurb) +
      "</span>" +
      '<span class="category-count">' +
      cat.works.length +
      ' paintings <span class="arrow" aria-hidden="true">→</span></span>' +
      "</span>" +
      "</a>"
    );
  }

  function renderHome() {
    return (
      '<div class="view view-home">' +
      '<section class="hero">' +
      '<div class="container hero-grid">' +
      '<div class="hero-copy">' +
      '<p class="eyebrow">East Meets West Studio · Signal Mountain, Tennessee</p>' +
      "<h1>Original Chinese brush paintings on rice paper.</h1>" +
      '<p class="lead">Works by <strong>Edythe T. Newbourne</strong> — each an original watercolor, painted by hand and matted to size. A portfolio of flowers, birds, landscapes, bamboo, and small creatures from the garden and pond.</p>' +
      '<div class="actions">' +
      '<a class="btn btn-primary" href="#/flowers">Explore the collection <span aria-hidden="true">→</span></a>' +
      '<a class="btn btn-ghost" href="#/contact">Contact the artist</a>' +
      "</div>" +
      '<p class="hero-note"><span>Original watercolor on rice paper</span><span aria-hidden="true">·</span><span>Matted to size</span><span aria-hidden="true">·</span><span>Twenty-five works in five collections</span></p>' +
      "</div>" +
      '<div class="hero-art">' +
      '<figure class="hero-frame">' +
      '<div class="hero-mat">' +
      '<img src="images/BirdAndFlower.jpg" width="480" height="348" alt="A bird in flight beside pink and purple peonies.">' +
      "</div>" +
      '<figcaption><img class="hero-caption-seal" src="images/chop1.gif" width="164" height="180" alt="" loading="lazy">Chinese brush painting on rice paper</figcaption>' +
      "</figure>" +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="section" id="collection">' +
      '<div class="container">' +
      '<header class="section-head">' +
      '<p class="eyebrow">The Collection</p>' +
      "<h2>Five collections, twenty-five original paintings</h2>" +
      "<p>Every work is an original Chinese brush painting on rice paper, matted to the size noted. Select a collection to see each painting, its title, and its dimensions.</p>" +
      "</header>" +
      '<div class="category-grid">' +
      CATEGORIES.map(categoryCard).join("") +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="section section-alt">' +
      '<div class="container artist-band">' +
      '<div class="artist-band-copy">' +
      '<p class="eyebrow">The Artist</p>' +
      "<h2>Edythe T. Newbourne</h2>" +
      "<p>Edythe T. Newbourne has studied at universities in the United States and pursued graduate study at the Zhejian Academy of Art in Hang Chow, China. She has taught for many years at colleges, art schools and workshops, as well as privately.</p>" +
      "<p>Her work has appeared in numerous shows and won ribbons in juried exhibitions, and is represented in private and public collections in the United States, Canada, England, Germany and Greece.</p>" +
      '<a class="text-link" href="#/contact">Read the artist’s biography &amp; contact information <span aria-hidden="true">→</span></a>' +
      "</div>" +
      '<figure class="artist-quote">' +
      '<img src="images/chop1.gif" width="164" height="180" alt="" loading="lazy">' +
      "<blockquote>“The work is Chinese Brush Painting on Rice Paper, Matted to the Size shown.”</blockquote>" +
      "<figcaption>— from the studio’s notes</figcaption>" +
      "</figure>" +
      "</div>" +
      "</section>" +
      "</div>"
    );
  }

  function artCard(cat, work) {
    return (
      '<a class="art-card" href="#/' +
      cat.id +
      "/" +
      work.id +
      '">' +
      '<span class="art-media">' +
      '<img src="' +
      asset(thumbPath(cat, work.id)) +
      '" alt="' +
      esc(work.alt) +
      '" loading="lazy">' +
      "</span>" +
      '<span class="art-info">' +
      '<span class="art-title">' +
      esc(work.title) +
      "</span>" +
      '<span class="art-meta">' +
      esc(work.size) +
      "</span>" +
      "</span>" +
      "</a>"
    );
  }

  function renderCategory(cat) {
    var others = CATEGORIES.filter(function (c) {
      return c.id !== cat.id;
    });
    return (
      '<div class="view view-category">' +
      '<div class="container">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '<a href="#/">Home</a><span class="sep" aria-hidden="true">/</span>' +
      '<span class="current" aria-current="page">' +
      esc(cat.name) +
      "</span>" +
      "</nav>" +
      '<header class="page-head">' +
      '<p class="eyebrow">Collection</p>' +
      "<h1>" +
      esc(cat.name) +
      "</h1>" +
      '<p class="page-lead">' +
      esc(cat.intro) +
      "</p>" +
      "</header>" +
      '<div class="art-grid">' +
      cat.works
        .map(function (w) {
          return artCard(cat, w);
        })
        .join("") +
      "</div>" +
      '<p class="gallery-note">Select any painting for a closer view. Dimensions are as inscribed on the original works; the size shown includes the 3-inch border mat.</p>' +
      '<div class="other-collections"><span>More collections</span>' +
      others
        .map(function (c) {
          return '<a href="#/' + c.id + '">' + esc(c.name) + "</a>";
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function renderPainting(cat, work) {
    var works = cat.works;
    var n = works.length;
    var idx = works.findIndex(function (w) {
      return w.id === work.id;
    });
    var prev = works[(idx - 1 + n) % n];
    var next = works[(idx + 1) % n];

    return (
      '<div class="view view-painting">' +
      '<div class="container">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '<a href="#/">Home</a><span class="sep" aria-hidden="true">/</span>' +
      '<a href="#/' +
      cat.id +
      '">' +
      esc(cat.name) +
      "</a>" +
      '<span class="sep" aria-hidden="true">/</span>' +
      '<span class="current" aria-current="page">' +
      esc(work.title) +
      "</span>" +
      "</nav>" +
      '<div class="painting-layout">' +
      '<figure class="painting-frame">' +
      '<div class="painting-mat">' +
      '<img src="' +
      asset(fullPath(cat, work.id)) +
      '" alt="' +
      esc(work.alt) +
      '">' +
      "</div>" +
      "<figcaption>" +
      esc(cat.name) +
      " · No. " +
      work.id +
      " of " +
      n +
      "</figcaption>" +
      "</figure>" +
      '<div class="painting-info">' +
      '<p class="eyebrow">' +
      esc(cat.name) +
      " Collection</p>" +
      "<h1>" +
      esc(work.title) +
      "</h1>" +
      '<p class="painting-summary">' +
      esc(work.alt) +
      "</p>" +
      '<dl class="spec-list">' +
      "<div><dt>Medium</dt><dd>Original Chinese brush painting on rice paper — watercolor &amp; ink</dd></div>" +
      "<div><dt>Size</dt><dd>" +
      esc(work.size) +
      '<span class="spec-note">As inscribed on the work; includes its 3-inch mat</span></dd></div>' +
      "<div><dt>Reference</dt><dd>" +
      esc(cat.name) +
      " No. " +
      work.id +
      " of " +
      n +
      "</dd></div>" +
      "</dl>" +
      '<div class="painting-actions">' +
      '<a class="btn btn-primary" href="#/contact">Contact the artist</a>' +
      '<a class="btn btn-ghost" href="#/' +
      cat.id +
      '">All ' +
      esc(cat.name) +
      ' <span aria-hidden="true">→</span></a>' +
      "</div>" +
      '<div class="painting-nav">' +
      '<a href="#/' +
      cat.id +
      "/" +
      prev.id +
      '">' +
      '<span class="nav-dir">← Previous</span>' +
      '<span class="nav-title">' +
      esc(prev.title) +
      "</span>" +
      "</a>" +
      '<a class="to-right" href="#/' +
      cat.id +
      "/" +
      next.id +
      '">' +
      '<span class="nav-dir">Next →</span>' +
      '<span class="nav-title">' +
      esc(next.title) +
      "</span>" +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<section class="more-in-collection">' +
      '<div class="section-row">' +
      "<h2>More in " +
      esc(cat.name) +
      "</h2>" +
      '<a class="text-link" href="#/' +
      cat.id +
      '">View all ' +
      n +
      ' <span aria-hidden="true">→</span></a>' +
      "</div>" +
      '<div class="mini-grid">' +
      works
        .map(function (item) {
          var current = item.id === work.id;
          return (
            '<a class="mini-card' +
            (current ? " is-current" : "") +
            '" href="#/' +
            cat.id +
            "/" +
            item.id +
            '"' +
            (current ? ' aria-current="page"' : "") +
            ">" +
            '<span class="mini-media"><img src="' +
            asset(thumbPath(cat, item.id)) +
            '" alt="' +
            esc(item.alt) +
            '" loading="lazy"></span>' +
            '<span class="mini-title">' +
            esc(item.title) +
            "</span>" +
            "</a>"
          );
        })
        .join("") +
      "</div>" +
      "</section>" +
      "</div>" +
      "</div>"
    );
  }

  function renderContact() {
    var emailLink = mailto("Chinese Brush Paintings");
    return (
      '<div class="view view-contact">' +
      '<div class="container">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '<a href="#/">Home</a><span class="sep" aria-hidden="true">/</span>' +
      '<span class="current" aria-current="page">Contact</span>' +
      "</nav>" +
      '<header class="page-head center-head">' +
      '<p class="eyebrow">Contact &amp; Studio</p>' +
      "<h1>Get in touch with the artist</h1>" +
      '<p class="page-lead">If you\'re interested in any of the artwork, or would like to discuss a piece, please get in touch.  These items are not for sale.</p>' +
      "</header>" +
      '<div class="contact-grid">' +
      '<section class="panel bio-panel">' +
      '<div class="bio-top">' +
      "<div>" +
      '<p class="eyebrow">The Artist</p>' +
      "<h2>Edythe T. Newbourne</h2>" +
      "</div>" +
      '<img class="contact-chop" src="images/chop1.gif" width="164" height="180" alt="" loading="lazy">' +
      "</div>" +
      "<p>The Artist’s education includes study at several universities in the United States with Graduate Study at Zhejian Academy of Art, Hang Chow, China. She has taught for many years at colleges, art schools and workshops, as well as privately.</p>" +
      '<p>Her work has appeared in numerous shows and won ribbons in juried exhibitions. It is represented in private and public collections in the United States, Canada, England, Germany and Greece. She may be contacted at <a href="' +
      emailLink +
      '">' +
      EMAIL +
      "</a>.</p>" +
      "</section>" +
      '<aside class="panel contact-card">' +
      '<p class="eyebrow">Get in Touch</p>' +
      "<h2>Email the studio</h2>" +
      "<p>Reach the artist directly by email with questions, or to talk about any of the paintings. Include the title of the work you have in mind.</p>" +
      '<a class="btn btn-primary" href="' +
      emailLink +
      '">' +
      EMAIL +
      "</a>" +
      '<dl class="contact-details">' +
      "<div><dt>Studio mail</dt><dd><br>Signal Mountain, TN 37377</dd></div>" +
      "<div><dt>Works</dt><dd>Original watercolors on rice paper, matted to size</dd></div>" +
      "</dl>" +
      "</aside>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function renderNotFound() {
    return (
      '<div class="view view-notfound">' +
      '<div class="container narrow center">' +
      '<p class="eyebrow">Page not found</p>' +
      "<h1>That page has wandered off the scroll.</h1>" +
      '<p class="page-lead">The page you were looking for isn’t here, but the gallery is open. Return to the studio to keep exploring the paintings.</p>' +
      '<a class="btn btn-primary" href="#/">Back to the studio</a>' +
      "</div>" +
      "</div>"
    );
  }

  /* ---------- Mobile navigation ---------- */

  function setMenu(open) {
    if (!header || !navToggle) {
      return;
    }
    var isOpen = header.classList.contains("nav-open");
    if (isOpen === open) {
      return;
    }
    header.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (header && navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest && event.target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (
        header.classList.contains("nav-open") &&
        !header.contains(event.target)
      ) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setMenu(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1060) {
        setMenu(false);
      }
    });
  }

  /* ---------- Router ---------- */

  function parseRoute() {
    var raw = window.location.hash.replace(/^#\/?/, "");
    var parts = raw
      .split("/")
      .filter(Boolean)
      .map(function (part) {
        try {
          return decodeURIComponent(part);
        } catch (error) {
          return part;
        }
      });

    if (!parts.length) {
      return { name: "home" };
    }

    var first = parts[0].toLowerCase();
    if (CAT_BY_ID[first]) {
      var cat = CAT_BY_ID[first];
      if (parts.length >= 2) {
        var id = Number(parts[1]);
        var work = cat.works.find(function (w) {
          return w.id === id;
        });
        if (work) {
          return { name: "painting", category: cat, work: work };
        }
      }
      return { name: "category", category: cat };
    }

    if (first === "contact") {
      return { name: "contact" };
    }
    return { name: "notfound" };
  }

  function updateNav(active) {
    if (!nav) {
      return;
    }
    nav.querySelectorAll("a[data-nav]").forEach(function (link) {
      var on = link.getAttribute("data-nav") === active;
      link.classList.toggle("is-active", on);
      if (on) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function render(options) {
    var opts = options || {};
    var route = parseRoute();
    var html;
    var title;
    var active = "";

    switch (route.name) {
      case "home":
        html = renderHome();
        title =
          "East Meets West Studio — Chinese Brush Paintings by Edythe T. Newbourne";
        active = "home";
        break;
      case "category":
        html = renderCategory(route.category);
        title = route.category.name + " — East Meets West Studio";
        active = route.category.id;
        break;
      case "painting":
        html = renderPainting(route.category, route.work);
        title =
          route.work.title +
          " — " +
          route.category.name +
          " — East Meets West Studio";
        active = route.category.id;
        break;
      case "contact":
        html = renderContact();
        title = "Contact — East Meets West Studio";
        active = "contact";
        break;
      default:
        html = renderNotFound();
        title = "Page Not Found — East Meets West Studio";
        active = "";
    }

    main.innerHTML = html;
    document.title = title;
    updateNav(active);
    setMenu(false);

    if (opts.scroll) {
      window.scrollTo(0, 0);
    }
    if (opts.focus) {
      try {
        main.focus({ preventScroll: true });
      } catch (error) {
        main.focus();
      }
    }
  }

  var initialLoad = true;

  window.addEventListener("hashchange", function () {
    render({ scroll: true, focus: !initialLoad });
    initialLoad = false;
  });

  render({ scroll: false, focus: false });
  initialLoad = false;
})();
