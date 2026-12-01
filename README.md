# Espinoza Drywall & Painting — website

A multi-page static website (plain HTML). **To preview: double-click `index.html`** — it opens in your browser. The other pages link from there.

## Pages

- `index.html` — homepage
- **Service pages** (one per keyword, great for Google): `interior-painting-tucson.html`, `exterior-painting-tucson.html`, `cabinet-refinishing-tucson.html`, `drywall-repair-tucson.html`, `popcorn-ceiling-removal-tucson.html`, `light-remodeling-tucson.html`
- **City pages** (local SEO): `painter-marana.html`, `painter-oro-valley.html`, `painter-sahuarita.html`, `painter-vail.html`, `painter-catalina-foothills.html`
- `styles.css` — shared design (all colors in one place at the top)
- `favicon.svg` — the paint-roller logo / browser icon
- `sitemap.xml`, `robots.txt` — help Google find every page

## Before it goes live

1. **Phone** — find & replace `5205550123` (call links) and `(520) 555-0123` (display text) across all files.
2. **Email** — find & replace `info@espinozadrywallpainting.com`.
3. **Domain** — once you have it, find & replace `https://espinozadrywallpainting.com` in the page `<head>` tags and in `sitemap.xml` / `robots.txt`.
4. **Quote form** (homepage) — go to **web3forms.com** (free), enter your email, copy the Access Key, and paste it into `value="REPLACE_WITH_YOUR_WEB3FORMS_KEY"` in `index.html`. Until then the form opens the visitor's email app addressed to you.
5. **Photos** — replace the gallery placeholder tiles in `index.html` with real before/after job photos.

## Colors

You mentioned wanting a different color scheme — when ready, edit the variables at the top of `styles.css` (`--ink` = navy, `--clay` = the orange accent, `--sand`/`--cream` = backgrounds). Every page updates automatically.

## SEO built in

Each page has a unique title & description, a single H1, internal links, JSON-LD schema (LocalBusiness / Service / FAQ), and is listed in `sitemap.xml`. After launch, submit the sitemap in Google Search Console and set up a free Google Business Profile — that's what drives local calls.

## Putting it online

Drop the whole folder onto your host (Vercel, Netlify, etc.) or into your domain's web root. Keep all files together so links and styles work.

---

*Note: this folder also contains leftover files from a first draft (`app/`, `components/`, `lib/`, `package.json`, `jsconfig.json`, and the `.mjs` config files). They aren't used by this site and can be deleted.*
