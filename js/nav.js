/* Header menu: aria-expanded, Esc to close, aria-current. Works with the details/summary markup when this file does not load. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var nav = document.querySelector("nav.site-nav");
  if (!nav) return;

  var menu = nav.querySelector("details.nav-menu");
  var groups = nav.querySelector("details.nav-groups");
  var btn = nav.querySelector(".nav-menu-btn");
  var menuSummary = menu ? menu.querySelector(":scope > summary") : null;
  var groupsSummary = groups ? groups.querySelector(":scope > summary") : null;
  var desktop = window.matchMedia("(min-width: 800px)");

  function syncViewport() {
    if (!menu) return;
    if (desktop.matches) menu.open = true;
    else menu.open = false;
    if (!menu.open && groups) groups.open = false;
    syncMenu();
    syncGroups();
  }

  function setExpanded(control, open) {
    if (control) control.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function setMenuLabel(control, open) {
    if (control) control.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function syncMenu() {
    var open = !!(menu && menu.open);
    setExpanded(btn, open);
    setExpanded(menuSummary, open);
    setMenuLabel(btn, open);
    setMenuLabel(menuSummary, open);
  }

  function syncGroups() {
    setExpanded(groupsSummary, !!(groups && groups.open));
  }

  function closeMenu() {
    if (groups) groups.open = false;
    if (menu && !desktop.matches) menu.open = false;
    syncMenu();
    syncGroups();
  }

  if (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      if (!menu) return;
      menu.open = !menu.open;
      if (!menu.open && groups) groups.open = false;
      syncMenu();
      syncGroups();
    });
  }

  if (menu) {
    menu.addEventListener("toggle", function () {
      if (!menu.open && groups) groups.open = false;
      syncMenu();
      syncGroups();
    });
  }

  if (groups) {
    groups.addEventListener("toggle", syncGroups);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var menuWasOpen = menu && menu.open && !desktop.matches;
    var groupsWereOpen = groups && groups.open;
    if (!menuWasOpen && !groupsWereOpen) return;
    closeMenu();
    if (menuWasOpen && btn && !btn.hidden) btn.focus();
    else if (groupsWereOpen && groupsSummary) groupsSummary.focus();
  });

  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target)) {
      if (groups) groups.open = false;
      if (menu && !desktop.matches) menu.open = false;
      syncMenu();
      syncGroups();
    }
  });

  function currentKey() {
    var path = location.pathname.replace(/\/index\.html$/i, "/");
    if (path === "" || path === "/") return "home";
    if (path.indexOf("/week") === 0) return "week";
    if (path.indexOf("/mens") === 0) return "mens";
    if (path.indexOf("/womens") === 0) return "womens";
    if (path.indexOf("/young-adults") === 0) return "young-adults";
    if (path.indexOf("/couples") === 0) return "couples";
    if (path.indexOf("/resources") === 0) return "resources";
    if (path.indexOf("/about") === 0) return "about";
    return "";
  }

  var key = currentKey();
  if (key) {
    var links = nav.querySelectorAll("a[href]");
    var i;
    for (i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href");
      var match =
        (key === "home" && href === "/") ||
        (key === "week" && href === "/week/") ||
        (key === "resources" && href === "/resources/") ||
        (key === "about" && href === "/about/") ||
        (key === "mens" && href === "/mens/") ||
        (key === "womens" && href === "/womens/") ||
        (key === "young-adults" && href === "/young-adults/") ||
        (key === "couples" && href === "/couples/");
      if (match) links[i].setAttribute("aria-current", "page");
    }
    if (key === "mens" || key === "womens" || key === "young-adults" || key === "couples") {
      if (groupsSummary) groupsSummary.setAttribute("aria-current", "true");
    }
    if (key === "week") {
      var weekLink = nav.querySelector('a[href="/week/"]');
      if (weekLink) weekLink.setAttribute("aria-current", "page");
    }
  }

  if (desktop.addEventListener) desktop.addEventListener("change", syncViewport);
  else if (desktop.addListener) desktop.addListener(syncViewport);

  syncViewport();
})();
