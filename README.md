# Pogula Abhinav — Portfolio

Personal portfolio site: a single page covering projects, skills, hackathons, leadership and contact details.

Plain HTML, CSS and JavaScript (ES modules). No framework, no build step and no dependencies.

## Project structure

```
.
├── index.html                  # All page content
├── css/
│   ├── base.css                # Design tokens (colours, fonts), reset, global typography
│   ├── layout.css              # Header, mobile menu, section layout, footer
│   ├── components.css          # Buttons, panels, tags, stats, photos, flow diagram, timeline
│   └── sections.css            # Styles used by one section only (hero, skills, contact…)
├── js/
│   ├── main.js                 # Entry point: imports and starts each feature
│   └── modules/
│       ├── menu.js             # Mobile menu (focus trap, Escape to close)
│       ├── active-nav.js       # Highlights the nav link for the section in view
│       ├── reveal.js           # Fade-in on scroll
│       ├── parallax.js         # Background photo parallax (desktop only)
│       ├── embers.js           # Canvas particle effect in the hero
│       ├── copy-email.js       # "Copy email" button
│       └── music.js            # Background music toggle
├── assets/
│   ├── images/
│   │   ├── backgrounds/        # One background photo per section
│   │   ├── photos/             # Portrait and event photos
│   │   └── og-image.jpg        # Link preview image (1200 × 630)
│   ├── audio/theme.mp3
│   ├── docs/Pogula_Abhinav_Resume.pdf
│   └── favicon.svg
└── vercel.json                 # Vercel config (clean URLs, asset caching)
```

## Running locally

The scripts are ES modules, and browsers won't load modules from `file://`. Open the site through a local server instead:

```bash
npx serve .
# or
python -m http.server 8000
```

You can also use the **Live Server** extension in VS Code.

## Deploying

This site is deployed on Vercel as a static site.

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```

You can also import the GitHub repo at vercel.com. Set Framework Preset to **Other** and leave the build settings empty. Every push to `main` then redeploys the site.

## Making changes

| To change…                     | Edit                                                   |
|--------------------------------|--------------------------------------------------------|
| Text, links, projects          | `index.html`                                           |
| Colours or fonts               | the variables at the top of `css/base.css`             |
| Résumé                         | replace `assets/docs/Pogula_Abhinav_Resume.pdf`        |
| Turn off an effect (e.g. music)| comment out its line in `js/main.js`                   |

Assets are cached by browsers for a week (`vercel.json`). If you replace an image and a returning visitor still sees the old one, rename the file.

## Accessibility

- Semantic landmarks and a "Skip to content" link
- Visible focus outlines and a keyboard-accessible mobile menu
- All motion is turned off when the OS "reduce motion" setting is on
