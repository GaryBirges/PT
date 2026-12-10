# Nagini Yoga & Personal Training — Website

Static site for Nagini Yoga & Personal Training (Eudoxia Hannl, Reading, UK).
No build step: plain HTML/CSS/JS served as-is.

## Structure
- `*.html` — pages (home, personaltraining, yoga, group, training, workshop, retreat, recipes + 3 recipe pages, seca, Terms of Service, index splash)
- `style.css`, `menu.css`, `formcarry-container.css` — styles
- `pic/`, `energy balls/`, `salad/`, `lemon&ginger chicken/` — images
- Private/internal assets (PSD, DOCX, PDF, license files) live **outside** the repo in `../PT-private-assets/`

## Local preview
Open any HTML file in a browser, or run a local server:
`python -m http.server 8000` then visit http://localhost:8000

## Deploy
GitHub Pages from this repo (`master` branch, site root). Pushing to `master` publishes the site.
Note: `form-process.php` was removed — GitHub Pages cannot execute PHP. Any future contact form should use Formcarry/Formspree or a mailto link.

## Conventions
- One commit per logical change group; descriptive messages (no single-word commits).
- Booking buttons use Calendly (`calendly.com/eudoxia87`); keep `href` fallbacks so buttons degrade gracefully without JS.
- Shared header/menu/footer are duplicated across pages — update all copies together (tracked in the upgrade plan, `drafts/PT-website-upgrade-plan.md`).
