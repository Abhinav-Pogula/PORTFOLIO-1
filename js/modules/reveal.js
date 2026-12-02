/**
 * Fades elements with the .reveal class in as they scroll into view.
 * The hidden/visible styles are in components.css ("Scroll reveal").
 *
 * Each element is revealed once, then unobserved, so it doesn't
 * fade out again when you scroll back up.
 */
export function initReveal({ reducedMotion }) {
  const elements = document.querySelectorAll(".reveal");

  // No animation wanted (or very old browser): just show everything.
  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15 }   // trigger when 15% of the element is visible
  );

  elements.forEach((el) => observer.observe(el));
}
