ESPINOZA PAINTING & DRYWALL — WEBSITE (upload set)
===================================================
Redesigned to match the approved master concept: charcoal + deep-teal + copper +
rose-gold, house-shaped service frames, trust row, 4-step process, Arizona service
emblem, real-photo gallery. All files sit at the ROOT of the GitHub repo.

WHAT CHANGED (this handoff pass)
--------------------------------
- New dark master palette site-wide (charcoal #111516, deep teal #07565B, teal
  #15999D, copper #B87958, rose gold #E8B99A, ivory #F5EDE3) — all colors live in
  the :root block at the top of styles.css.
- Hero now uses the desert-home photo (hero.jpg) with dark overlay + estimate CTA.
- Six services shown as rose-gold house-shaped frames with HTML titles (not baked
  into images). Images: interior/exterior/cabinets/drywall/texture/remodel.jpg.
- Trust row, "Our Process" (4 steps), and an Arizona "Proudly Serving Tucson" emblem.
- Our Work gallery uses the sharper first-pass real photos (work-*.jpg, ~1000px) with
  WebP copies supplied. Generated artwork is used only as service illustrations.
- Brand name updated to "Espinoza Painting & Drywall — A Family Company".

LOGO — drop yours in
--------------------
The header/footer currently use a simple SVG mark as a placeholder. In index.html
there's a comment: "LOGO SLOT". When you add your logo file to this folder (ideally a
transparent PNG or SVG named logo.png / logo.svg), tell me and I'll swap the mark for
<img class="logo-img" src="logo.png" alt="Espinoza Painting & Drywall">. (CSS for
.logo-img is already in styles.css.)

STILL OPEN / NOTES
------------------
- Real-photo passes: originals + first-pass + enhanced were supplied; the site uses
  first-pass. Neither enhancement was "approved" — send sharper originals anytime.
- Form is wired to Formspree (https://formspree.io/f/mrpqwvgr). Verify after deploy.
- Vercel Analytics tag is on every page; just enable Analytics in the project.

UPLOAD + DEPLOY
---------------
1. Upload everything in this folder to the GitHub repo root.
2. Vercel > Settings > Build and Deployment: Framework Preset = Other, Build Command
   blank, Output Directory blank. Save, Redeploy. (No package.json here = static.)

Contact on site: (520) 409-5786 · info@espinozapaints.com · www.EspinozaPaints.com
