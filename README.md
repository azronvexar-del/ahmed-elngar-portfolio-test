# Ahmed M Elngar — Portfolio (TEST variant)

A **test / experiment variant** of Ahmed M Elngar's portfolio, rebuilt
2026-12-28 from his Google Stitch design
(https://stitch.google.com/projects/4741883907693860627):
light-first editorial-minimal + bento, warm off-white `#F7F6F2` / ink
`#111318` / electric violet `#6C4CF1`, lavender + mint pastels, Jost
headings, Radio Canada Big body, Spline Sans Mono labels, glass pill
navbar, arch hero portrait with floating tech chips, and alternating
off-white / white / ink-black sections. English/Arabic (full RTL) and
light/dark themes are built in; both choices are remembered.

Corrections applied on top of the Stitch design, per Ahmed:
DEPI Training is **Completed** (like ITI), and the credentials section
shows **exactly 4 certificates** (ITI, Eng. Hady Heikal, two Microsoft
Office) and nothing else. Real assets throughout: Ahmed's
cutout portrait, AE logo, college photo, certificate images with a
full-screen lightbox, and real app screens (StyliQ, MASAR, FitLife)
inside phone frames with an Inspect Screens overlay.

> This is a test variant only. The main portfolio lives elsewhere
> (https://portfolioahmed-rose.vercel.app/) — this repo does not replace it.
> Live test domain: https://ahmed-elngar-portfolio-test.vercel.app/
> (the OG share-card tags already point there).

## Structure (handover split)

```
index.html                  markup only (+ tiny early-theme/lang script)
css/style.css               all styles (themes, RTL, responsive, motion)
js/main.js                  content data arrays at the top, then logic
assets/images/              real assets: portrait cutout, AE logo, app screens
                            (styliq-*, metro-*, fit-*), certificates (cert-*),
                            university.webp, iti-logo.webp, depi-logo.webp,
                            og-share-card.png
assets/cv/Ahmed_Elngar_CV.pdf
README.md                   this file
```

## How to edit

- **Text (EN/AR):** `js/main.js` → `I18N` object. Keep both languages in parity.
- **Projects:** `js/main.js` → `PROJECTS` array (StyliQ featured wide card,
  MASAR + FitLife below; 4 real screens with captions per app).
  "Inspect Screens" opens the overlay from this data.
- **Certificates:** `js/main.js` → `CERTS` array (exactly 4; `cat` is
  `mobile` or `office` and drives the All/Mobile/Microsoft Office filters,
  counts, grid and lightbox).
- **Skills / experience:** `SKILLS` (3 cards) and `EXPERIENCE`
  (ITI + DEPI, both Completed, Challenge/Action/Result) in the same file.
- **Colors / type:** CSS variables at the top of `css/style.css`
  (`:root` = light theme, `[data-theme="dark"]` = dark theme).
- **Images:** replace files in `assets/images/` keeping the same names,
  or update the paths in `js/main.js` / `index.html`.
- **CV:** replace `assets/cv/Ahmed_Elngar_CV.pdf` (nav Download CV button).

## Notes

- Defaults: English, light theme. Language and theme choices are
  remembered in `localStorage` (`ae-test-lang`, `ae-test-theme`).
- The contact form opens WhatsApp with the message prefilled; the site
  itself sends and stores nothing.
- Motion respects `prefers-reduced-motion`; below-fold images are lazy-loaded.
- No build step: open `index.html` via any static server
  (e.g. `python3 -m http.server`) or deploy the folder as-is.
