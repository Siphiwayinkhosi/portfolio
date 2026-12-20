# Siphiwayinkhosi Mahlalela Portfolio

A React and Vite portfolio for a software engineer. GSAP
ScrollTrigger powers the cinematic hero, section reveals, and the process
diagram. The work index uses native expandable project references. The
opening, scroll, and disclosure effects respect the reduced-motion setting.

## Local development

```bash
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. Use
`npm run preview` to test the production bundle locally.

Project details and contact information live in `src/data/portfolio.js`. The
WhatsApp CRM illustration in `src/components/CrmPreview.jsx` uses synthetic
data. Static images and fonts live in `public/`.

The GitHub repository's `main` branch deploys to
[the live portfolio](https://portfolio-lac-rho-33.vercel.app/) on Vercel.

## The lake and summit

The opening camera and the BUILD mask share a GSAP timeline in
`src/motion/scroll.js`. The WebGL renderer in `src/motion/landscape.js` and
`lake.frag` draws the light ring and its reflection. Click or tap the water to
send a ripple across the surface. See [landscape artwork](docs/landscapes.md)
for the two backdrops.

The sound button starts a Web Audio score in `src/motion/score.js`. Playback
is off on a fresh visit and pauses while the tab is hidden. The site falls
back to a still lake without WebGL. Reduced motion and short viewports skip
the pinned sequence.
