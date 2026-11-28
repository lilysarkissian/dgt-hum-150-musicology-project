// One menu for the whole site. To add or rename a page, edit MENU below (and nothing else).
(function () {
  var MENU = [
    { label: "Home", href: "index.html" },
    { label: "Project", items: [["The Data", "data.html"], ["Sources", "sources.html"]] },
    { label: "Analysis", items: [
        ["Artists", "artists.html"],
        ["Trends by Year", "trends.html"],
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
