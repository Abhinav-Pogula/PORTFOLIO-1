/**
 * Glowing embers drifting up through the hero, drawn on a <canvas>.
 *
 * Each particle rises at its own speed, sways side to side on a sine wave,
 * fades out near the top and is recycled at the bottom when it leaves the screen.
 * The animation only runs while the hero is visible.
 */

const COLOR_CORE = "255, 190, 120";   // bright centre
const COLOR_GLOW = "228, 111, 42";    // ember orange edge

export function initEmbers({ reducedMotion }) {
  const canvas = document.querySelector(".embers");
  const hero = document.getElementById("top");
  if (!canvas || !hero || reducedMotion) return;

  const ctx = canvas.getContext("2d");
  const count = window.innerWidth < 640 ? 40 : 60;   // fewer particles on phones

  let width = 0;
  let height = 0;
  let running = false;
  let frameId = 0;

  // Size the canvas for sharp rendering on high-DPI screens (capped at 2x).
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Give a particle new random properties. On first load (initial = true)
  // particles are scattered over the whole hero; after that they restart at the bottom.
  function respawn(p, initial = false) {
    p.x = Math.random() * width;
    p.y = initial ? Math.random() * height : height + 10;
    p.radius = 0.6 + Math.random() * 1.8;
    p.speedY = 0.25 + Math.random() * 0.7;
    p.driftX = (Math.random() - 0.5) * 0.3;
    p.alpha = 0.35 + Math.random() * 0.55;
    p.phase = Math.random() * Math.PI * 2;   // offsets the sway so particles don't move together
    return p;
  }

  resize();
  const particles = Array.from({ length: count }, () => respawn({}, true));

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";   // overlapping glows add up and get brighter

    for (const p of particles) {
      p.y -= p.speedY;
      p.x += p.driftX + Math.sin(time / 1400 + p.phase) * 0.25;
      if (p.y < -10) respawn(p);

      // Fade out over the top 35% of the hero
      const fade = Math.min(1, p.y / (height * 0.35));
      const glowRadius = p.radius * 4;

      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
      gradient.addColorStop(0, `rgba(${COLOR_CORE}, ${p.alpha * fade})`);
      gradient.addColorStop(0.35, `rgba(${COLOR_GLOW}, ${p.alpha * 0.6 * fade})`);
      gradient.addColorStop(1, `rgba(${COLOR_GLOW}, 0)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    if (running) frameId = requestAnimationFrame(draw);
  }

  // Pause the loop when the hero scrolls out of view to save CPU.
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !running) {
      running = true;
      frameId = requestAnimationFrame(draw);
    } else if (!entry.isIntersecting) {
      running = false;
      cancelAnimationFrame(frameId);
    }
  }).observe(hero);

  new ResizeObserver(resize).observe(canvas);
}
