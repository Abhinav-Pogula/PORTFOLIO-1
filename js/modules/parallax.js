/**
 * Subtle parallax on each section's background photo.
 *
 * As a section moves through the viewport, its photo is shifted slightly
 * in the opposite direction, so it seems to scroll a bit slower than the page.
 *
 * Desktop only (mouse/trackpad): on phones it tends to feel jittery and
 * costs battery.
 */
export function initParallax({ reducedMotion }) {
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reducedMotion || !hasFinePointer) return;

  const layers = [...document.querySelectorAll(".chapter")]
    .map((section) => ({ section, img: section.querySelector(".bg img") }))
    .filter((layer) => layer.img);

  function update() {
    const viewportHeight = window.innerHeight;

    for (const { section, img } of layers) {
      const rect = section.getBoundingClientRect();

      // Skip sections that are well off-screen
      if (rect.bottom < -100 || rect.top > viewportHeight + 100) continue;

      // How far the section's centre is from the viewport's centre
      const offsetFromCentre = rect.top + rect.height / 2 - viewportHeight / 2;

      // Move the image 8% of that distance, capped at 4% of the section height.
      // The image is 8% taller than the section (layout.css), so ±4% never shows a gap.
      const maxShift = rect.height * 0.04;
      const shift = Math.max(-maxShift, Math.min(maxShift, -offsetFromCentre * 0.08));

      img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    }
  }

  // Scroll events can fire many times per frame; requestAnimationFrame
  // makes sure we only do the work once per frame.
  let scheduled = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        update();
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", update);
  update();
}
