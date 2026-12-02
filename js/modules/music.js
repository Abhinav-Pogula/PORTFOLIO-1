/**
 * Background theme music with a toggle button in the header.
 *
 * Browsers block audio until the visitor interacts with the page, so the
 * music starts on the first click or key press anywhere — unless the visitor
 * has muted it before (remembered in localStorage).
 * Volume fades in and out instead of cutting abruptly.
 */

const AUDIO_SRC = "assets/audio/theme.mp3";
const TARGET_VOLUME = 0.2;
const STORAGE_KEY = "pa-music-muted";   // "1" = visitor muted it last time

export function initMusic() {
  const button = document.querySelector(".music-btn");
  if (!button) return;

  const audio = new Audio(AUDIO_SRC);
  audio.loop = true;
  audio.preload = "none";   // don't download the mp3 until it's actually played
  audio.volume = 0;

  let playing = false;
  let fadeFrame = 0;

  // Animate the volume from its current value to `target` over `duration` ms.
  // k * k * (3 - 2k) is "smoothstep": it eases in and out so the fade sounds natural.
  function fadeTo(target, duration, onDone) {
    cancelAnimationFrame(fadeFrame);
    const start = audio.volume;
    const startTime = performance.now();

    function step(now) {
      const k = Math.min(1, (now - startTime) / duration);
      audio.volume = start + (target - start) * (k * k * (3 - 2 * k));
      if (k < 1) fadeFrame = requestAnimationFrame(step);
      else if (onDone) onDone();
    }
    fadeFrame = requestAnimationFrame(step);
  }

  function setPlaying(shouldPlay) {
    playing = shouldPlay;
    button.setAttribute("aria-pressed", String(shouldPlay));
    button.setAttribute("aria-label", shouldPlay ? "Mute music" : "Play music");
    button.classList.toggle("playing", shouldPlay);

    if (shouldPlay) {
      audio
        .play()
        .then(() => fadeTo(TARGET_VOLUME, 2500))
        .catch(() => setPlaying(false));   // autoplay was blocked — reset the button
    } else {
      fadeTo(0, 900, () => audio.pause());
    }
  }

  button.addEventListener("click", (event) => {
    event.stopPropagation();   // don't let this click count as the "first interaction" below
    localStorage.setItem(STORAGE_KEY, playing ? "1" : "0");
    setPlaying(!playing);
  });

  // Start on the first interaction, unless the visitor muted it on a previous visit.
  if (localStorage.getItem(STORAGE_KEY) !== "1") {
    const startOnFirstInteraction = (event) => {
      if (button.contains(event.target)) return;
      window.removeEventListener("pointerdown", startOnFirstInteraction);
      window.removeEventListener("keydown", startOnFirstInteraction);
      if (!playing) setPlaying(true);
    };
    window.addEventListener("pointerdown", startOnFirstInteraction);
    window.addEventListener("keydown", startOnFirstInteraction);
  }
}
