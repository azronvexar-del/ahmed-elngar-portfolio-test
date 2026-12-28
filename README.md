# Ahmed M Elngar — Portfolio (TEST variant)

A **test / experiment variant** of Ahmed M Elngar's portfolio: warm cream +
ink + fiery orange, typography-first, with a floating glass pill header,
giant mixed sans/serif name, orbit rings around the portrait, full-width
a violet flower "My Projects" section with glass cards and tilted phone
frames (StyliQ, MASAR, FitLife), a giant marquee, numbered service
rows, a journey card (college + ITI/DEPI training, both completed +
toolbox), four certificate rows with previews, and a WhatsApp contact form. English/Arabic (full RTL)
and light/dark themes are built in.

> This is a test variant only. The main portfolio lives elsewhere
> (https://portfolioahmed-rose.vercel.app/) — this repo does not replace it.
> Intended test domain: https://ahmed-elngar-portfolio-test.vercel.app/
> (the OG share-card tags already point there).

## Structure (handover split)

```
index.html                  markup only (+ tiny early-theme script in <head>)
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
- **Projects:** `js/main.js` → `PROJECTS` array (name, tag, description,
  stack, role, GitHub link, and 4 real screens with captions per app).
  Clicking a card opens the full-screen showcase from this data. The
  flower visual in the section header is embedded as a data URI at the
  end of `css/style.css` (`.pf-flower`).
- **Certificates:** `js/main.js` → `CERTS` array (title, issuer, date,
  detail, image). Rows, previews and the lightbox render from it.
- **Skills / services / experience / toolbox / timeline / marquee:**
  `SKILLS`, `SERVICES`, `EXPERIENCE`, `TOOLBOX`, `TIMELINE`, `MARQUEE`
  arrays in the same file.
- **Colors / type:** CSS variables at the top of `css/style.css`
  (`:root` = light cream theme, `[data-theme="dark"]` = dark theme).
- **Images:** replace files in `assets/images/` keeping the same names,
  or update the paths in `js/main.js` / `index.html`.
- **CV:** replace `assets/cv/Ahmed_Elngar_CV.pdf`.

## Notes

- Defaults: English, light (cream) theme. Language and theme choices are
  remembered in `localStorage` (`ae-test-lang`, `ae-test-theme`).
- The contact form opens WhatsApp with the message prefilled; the site
  itself sends and stores nothing.
- Motion respects `prefers-reduced-motion`; below-fold images are lazy-loaded.
- No build step: open `index.html` via any static server
  (e.g. `python3 -m http.server`) or deploy the folder as-is.
