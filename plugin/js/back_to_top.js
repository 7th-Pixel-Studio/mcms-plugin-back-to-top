/**
 * Pixel Back to Top
 *
 * Adds a "back to top" button to every page. It appears once the visitor has
 * scrolled down the height of the window, and scrolls back up when pressed
 * (at once when the visitor prefers reduced motion).
 */
(function () {
  "use strict";

  if (document.querySelector(".pixel-back-to-top")) {
    return;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "pixel-back-to-top";
  button.setAttribute("aria-label", "Back to top");
  button.title = "Back to top";
  button.textContent = "\u2191";
  button.dataset.visible = "false";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  });

  function update() {
    const visible = window.scrollY > window.innerHeight;
    button.dataset.visible = String(visible);
    button.tabIndex = visible ? 0 : -1;
  }

  window.addEventListener("scroll", update, { passive: true });
  document.body.appendChild(button);
  update();
})();
