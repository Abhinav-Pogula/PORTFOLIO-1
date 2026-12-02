/**
 * Full-screen mobile menu.
 *
 * Accessibility details:
 *  - aria-expanded on the Menu button reflects the open state
 *  - focus moves into the menu when it opens and back when it closes
 *  - Tab / Shift+Tab are "trapped" inside the menu while it's open
 *  - Escape closes it
 */
export function initMobileMenu() {
  const sheet = document.getElementById("mobile-menu");
  const menuBtn = document.querySelector(".menu-btn");
  if (!sheet || !menuBtn) return;

  const closeBtn = sheet.querySelector(".sheet-close");

  function open() {
    sheet.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("locked");   // stop the page behind from scrolling
    closeBtn.focus();
  }

  // restoreFocus is false when a link was clicked: the browser is about to
  // jump to that section, so we shouldn't pull focus back to the button.
  function close(restoreFocus = true) {
    sheet.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("locked");
    if (restoreFocus) menuBtn.focus();
  }

  menuBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", () => close());

  // Close after choosing a section
  sheet.addEventListener("click", (event) => {
    if (event.target.closest("a")) close(false);
  });

  document.addEventListener("keydown", (event) => {
    if (sheet.hidden) return;

    if (event.key === "Escape") {
      close();
      return;
    }

    // Focus trap: wrap from last element to first (and back with Shift)
    if (event.key === "Tab") {
      const focusable = [...sheet.querySelectorAll("a[href], button")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // If the window is resized to desktop width while the menu is open, close it
  // (the desktop nav takes over at 901px — keep in sync with layout.css).
  window.matchMedia("(min-width: 901px)").addEventListener("change", (mq) => {
    if (mq.matches && !sheet.hidden) close(false);
  });
}
