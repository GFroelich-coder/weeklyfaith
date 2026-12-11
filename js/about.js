/* Show or hide the "About this Sunday's name" text in the week hero. */
(function () {
  "use strict";

  function setOpen(button, open) {
    var panel = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", open ? "true" : "false");
    if (panel) panel.hidden = !open;
  }

  document.querySelectorAll("[data-about-toggle]").forEach(function (button) {
    setOpen(button, button.getAttribute("aria-expanded") === "true");
    button.addEventListener("click", function () {
      setOpen(button, button.getAttribute("aria-expanded") !== "true");
    });
  });

  document.querySelectorAll('a[href="#sunday-name"]').forEach(function (link) {
    link.addEventListener("click", function () {
      var button = document.querySelector("[data-about-toggle]");
      if (button) setOpen(button, true);
    });
  });
})();
