// One menu for the whole site. To add or rename a page, edit MENU below (and nothing else).
(function () {
  var MENU = [
    { label: "Home", href: "index.html" },
    { label: "Project", items: [["The Data", "data.html"], ["Sources", "sources.html"]] },
    { label: "Analysis", items: [
        ["Timeline", "timeline.html"],
        ["Artists", "artists.html"],
        ["Audio Fingerprints", "fingerprints.html"],
        ["Time Signatures", "meter.html"],
        ["Song Titles", "titles.html"]
    ] },
    { label: "Conclusion", href: "conclusion.html" }
  ];

  var here = location.pathname.split("/").pop() || "index.html";
  if (here.indexOf(".") === -1) here += ".html";

  var nav = document.getElementById("site-nav");
  if (!nav) return;
  var bar = document.createElement("ul");
  bar.className = "menu";

  function link(text, href) {
    var a = document.createElement("a");
    a.href = href; a.textContent = text;
    if (href === here) a.setAttribute("aria-current", "page");
    return a;
  }

  MENU.forEach(function (m) {
    var li = document.createElement("li");
    if (m.href) {
      li.appendChild(link(m.label, m.href));
    } else {
      li.className = "dropdown";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = m.label + " \u25BE";
      var sub = document.createElement("ul");
      var active = false;
      m.items.forEach(function (it) {
        var item = document.createElement("li");
        item.appendChild(link(it[0], it[1]));
        if (it[1] === here) active = true;
        sub.appendChild(item);
      });
      if (active) btn.className = "current-parent";
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = li.classList.contains("open");
        closeAll();
        if (!open) { li.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
      });
      li.appendChild(btn); li.appendChild(sub);
    }
    bar.appendChild(li);
  });

  function closeAll() {
    bar.querySelectorAll(".dropdown").forEach(function (d) {
      d.classList.remove("open");
      d.querySelector("button").setAttribute("aria-expanded", "false");
    });
  }
  document.addEventListener("click", closeAll);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var open = bar.querySelector(".dropdown.open button");
      closeAll();
      if (open) open.focus();
    }
  });
  nav.appendChild(bar);
})();


// ---- Sleeve walls on both sides of the page (wide screens only; the CSS hides them on narrow screens) ----
// Left wall: the most popular song of each year in the dataset. Right wall: the runner-up.
// Color comes from the data: hue = valence (blue = low, through violet and magenta to orange = high),
// saturation and lightness = energy.
// To use a real cover instead, put an image path in "image", e.g. "images/covers/babe.jpg",
// and make sure you have the right to show it (and credit it on the Sources page).
(function () {
  var TOP = [
  {
    "year": 1980,
    "title": "Babe",
    "artist": "Styx",
    "h": 356,
    "s": 60,
    "l": 37,
    "image": ""
  },
  {
    "year": 1981,
    "title": "Together",
    "artist": "Tierra",
    "h": 332,
    "s": 63,
    "l": 38,
    "image": ""
  },
  {
    "year": 1982,
    "title": "Do I Do",
    "artist": "Stevie Wonder",
    "h": 319,
    "s": 65,
    "l": 39,
    "image": ""
  },
  {
    "year": 1983,
    "title": "My Love",
    "artist": "Lionel Richie",
    "h": 249,
    "s": 51,
    "l": 34,
    "image": ""
  },
  {
    "year": 1984,
    "title": "Cruel Summer",
    "artist": "Bananarama",
    "h": 320,
    "s": 65,
    "l": 38,
    "image": ""
  },
  {
    "year": 1985,
    "title": "Take On Me",
    "artist": "a-ha",
    "h": 10,
    "s": 72,
    "l": 41,
    "image": ""
  },
  {
    "year": 1986,
    "title": "I’m Your Man",
    "artist": "Wham!",
    "h": 292,
    "s": 50,
    "l": 33,
    "image": ""
  },
  {
    "year": 1987,
    "title": "Control",
    "artist": "Janet Jackson",
    "h": 269,
    "s": 61,
    "l": 37,
    "image": ""
  },
  {
    "year": 1988,
    "title": "Red Red Wine",
    "artist": "UB40",
    "h": 343,
    "s": 69,
    "l": 40,
    "image": ""
  },
  {
    "year": 1989,
    "title": "Stand",
    "artist": "R.E.M.",
    "h": 1,
    "s": 68,
    "l": 40,
    "image": ""
  }
];
  var RUNNER_UP = [
  {
    "year": 1980,
    "title": "The Rose",
    "artist": "Bette Midler",
    "h": 260,
    "s": 62,
    "l": 38,
    "image": ""
  },
  {
    "year": 1981,
    "title": "I Love You",
    "artist": "Climax Blues Band",
    "h": 305,
    "s": 63,
    "l": 38,
    "image": ""
  },
  {
    "year": 1982,
    "title": "Trouble",
    "artist": "Lindsey Buckingham",
    "h": 345,
    "s": 70,
    "l": 40,
    "image": ""
  },
  {
    "year": 1983,
    "title": "Every Breath You Take",
    "artist": "The Police",
    "h": 348,
    "s": 56,
    "l": 35,
    "image": ""
  },
  {
    "year": 1984,
    "title": "Girls Just Want To Have Fun",
    "artist": "Cyndi Lauper",
    "h": 346,
    "s": 68,
    "l": 40,
    "image": ""
  },
  {
    "year": 1985,
    "title": "Everybody Wants To Rule The World",
    "artist": "Tears for Fears",
    "h": 316,
    "s": 68,
    "l": 40,
    "image": ""
  },
  {
    "year": 1986,
    "title": "Nasty",
    "artist": "Janet Jackson",
    "h": 312,
    "s": 54,
    "l": 35,
    "image": ""
  },
  {
    "year": 1987,
    "title": "Livin’ On A Prayer",
    "artist": "Bon Jovi",
    "h": 357,
    "s": 71,
    "l": 41,
    "image": ""
  },
  {
    "year": 1988,
    "title": "Sweet Child O’ Mine",
    "artist": "Guns N’ Roses",
    "h": 330,
    "s": 73,
    "l": 41,
    "image": ""
  },
  {
    "year": 1989,
    "title": "Wild Thing",
    "artist": "Tone Lōc",
    "h": 291,
    "s": 66,
    "l": 39,
    "image": ""
  }
];

  function sleeve(s, i) {
    var d = document.createElement("div");
    d.className = "sleeve";
    d.style.setProperty("--h", s.h);
    d.style.setProperty("--s", s.s + "%");
    d.style.setProperty("--l", s.l + "%");
    d.style.setProperty("--tilt", (i % 2 ? 1.5 : -1.5) + "deg");
    if (s.image) {
      var img = document.createElement("img");
      img.src = s.image; img.alt = "Cover of " + s.title + " by " + s.artist; img.loading = "lazy";
      d.appendChild(img);
    } else {
      d.innerHTML = '<span class="sleeve-disc"></span><span class="sleeve-year"></span>' +
                    '<span class="sleeve-text"><strong></strong><em></em></span>';
      d.querySelector(".sleeve-year").textContent = s.year;
      d.querySelector("strong").textContent = s.title;
      d.querySelector("em").textContent = s.artist;
    }
    return d;
  }

  function wall(data, labelText, side) {
    var rail = document.createElement("aside");
    rail.className = "sleeve-rail rail-" + side;
    rail.setAttribute("aria-hidden", "true");   // decorative; the same information is in the charts
    var label = document.createElement("div");
    label.className = "rail-label";
    label.textContent = labelText;
    var win = document.createElement("div");
    win.className = "rail-window";
    var track = document.createElement("div");
    track.className = "sleeve-track";
    for (var copy = 0; copy < 2; copy++) {      // two identical sets make the scroll loop seamless
      var set = document.createElement("div");
      set.className = "sleeve-set";
      data.forEach(function (s, i) { set.appendChild(sleeve(s, i)); });
      track.appendChild(set);
    }
    win.appendChild(track); rail.appendChild(label); rail.appendChild(win);
    document.body.appendChild(rail);
    return rail;
  }

  // Left wall = 1980-84, right wall = 1985-89 (top songs first, then runners-up)
  // Order: one round of the top songs (e.g. 1980, 81, 82, 83, 84), then one round of the runners-up
  function half(from, to) {
    function pick(list) { return list.filter(function (d) { return d.year >= from && d.year <= to; })
                                     .sort(function (a, b) { return a.year - b.year; }); }
    return pick(TOP).concat(pick(RUNNER_UP));
  }
  var rails = [wall(half(1980, 1984), "Popular Songs from the Years 80-84", "left"),
               wall(half(1985, 1989), "Popular Songs from the Years 85-89", "right")];

  // Keep the walls just below the header, and let them slide up as the header scrolls away
  var header = document.querySelector("header");
  function place() {
    var t = header ? Math.max(16, header.getBoundingClientRect().bottom + 16) : 16;
    rails.forEach(function (r) { r.style.top = t + "px"; });
  }
  place();
  window.addEventListener("scroll", place, { passive: true });
  window.addEventListener("resize", place);
})();
