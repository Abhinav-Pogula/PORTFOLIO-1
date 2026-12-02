/**
 * main.js — entry point.
 *
 * Each feature lives in its own file under js/modules/ and exports one
 * init function. This file just wires them up, so you can switch a
 * feature off by commenting out a single line.
 *
 * Loaded with <script type="module">, which runs after the HTML is parsed
 * (no need for DOMContentLoaded).
 */

import { initMobileMenu } from "./modules/menu.js";
import { initActiveNav } from "./modules/active-nav.js";
import { initReveal } from "./modules/reveal.js";
import { initParallax } from "./modules/parallax.js";
import { initEmbers } from "./modules/embers.js";
import { initCopyEmail } from "./modules/copy-email.js";
import { initMusic } from "./modules/music.js";

// Respect the OS-level "reduce motion" setting for all animations.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

initMobileMenu();
initActiveNav();
initCopyEmail();
initMusic();

initReveal({ reducedMotion });
initParallax({ reducedMotion });
initEmbers({ reducedMotion });
