ESPINOZA PAINTS — WEBSITE (upload set)
=======================================

These files go to GitHub / Vercel. They must sit at the ROOT of the repo
(index.html at the top level, not inside a folder).

CONTENTS
--------
index.html + 6 service pages + 5 city pages .... the site
styles.css ..................................... shared design (colors in :root at top)
favicon.svg .................................... logo / browser icon
sitemap.xml, robots.txt ........................ help Google find every page
IMAGE-KIT.txt .................................. prompts + filenames for your photos
README.txt ..................................... this file

STATUS OF THINGS
----------------
- Phone (520) 409-5786, email info@espinozapaints.com, domain espinozapaints.com: DONE.
- Quote form: WIRED to your Formspree (https://formspree.io/f/mrpqwvgr). It will send
  real emails once the site is live on your domain and you've confirmed the form in
  Formspree. (We'll verify this together.)
- Vercel Analytics: script tag already on every page — just turn on Analytics in Vercel.
- Images: the homepage hero and the 6 service cards pull in photos BY FILENAME. Until
  you add them, a solid color block shows (never looks broken). See IMAGE-KIT.txt for
  the exact filenames, sizes, and ChatGPT prompts. Drop the .jpg files in this folder.
- Gallery / before-after: removed for now — we'll add them back with REAL job photos.

UPLOAD TO GITHUB
----------------
Open this folder, select ALL files inside (including any .jpg photos you've added),
and upload them to the repo root ("Add file" > "Upload files").

FIX THE VERCEL BUILD (one time)
-------------------------------
This set has NO package.json, so Vercel should deploy it as a static site. To be safe:
  Vercel > project > Settings > Build and Deployment
    - Framework Preset: Other
    - Build Command: blank (override off)
    - Output Directory: blank
  Save, then Deployments > Redeploy.

CHANGING COLORS
---------------
All colors live in the :root block at the top of styles.css
(--clay = copper, --teal = teal, --ink = charcoal). Change them once; every page updates.
