/**
 * Highlights the nav link for the section currently in the middle of the screen.
 *
 * The rootMargin shrinks the observer's "viewport" to a thin band around
 * the vertical centre (45% cut from the top, 50% from the bottom). A section
 * counts as "current" when it crosses that band.
 *
 * Sections can set data-nav to point at a different link — the three project
 * case files use data-nav="projects" so "Projects" stays highlighted.
 */
export function initActiveNav() {
  const links = [...document.querySelectorAll(".nav a, .sheet ul a")];
  const sections = document.querySelectorAll("main > section");

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        const id = entry.target.dataset.nav || entry.target.id;
        for (const link of links) {
          // The hero (#top) has no nav link, so every link ends up inactive there.
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}
