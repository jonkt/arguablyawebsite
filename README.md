# Arguably Limited Website (`arguably.ltd`)

Static showcase and release catalog for Arguably Limited tools, hosted on GitHub Pages.

## Adding a New App

1. Add an icon PNG and screenshot images to `assets/`.
2. Append one entry object to `window.ARGUABLY_APPS` in `apps.js`:
   - `id`, `number`, `name`, `icon`, `tagline`, `badge`, `accent`, `accentSoft`
   - `specs`, `description`, `highlights` (4 short feature items), optional `faq`, optional `sourceUrl`
   - `release`: `{ repo, mode ("latest" | "releases"), assetPattern, fallbackUrl, fallbackVersion }`
   - `mediaAspect` (`"wide"` or `"square"`) and `screenshots` (`[{ label, src, alt, caption }]`)
3. Commit and push to `main` — the catalog shelf, app stage, URL hash (`#<id>`), screenshot tabs, lightbox, and live GitHub Release resolution update automatically.
