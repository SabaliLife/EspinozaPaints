ESPINOZA PAINTS — WEBSITE (upload set)
=======================================

These are the ONLY files that go to GitHub / Vercel. Everything here should sit
at the ROOT of your GitHub repo (index.html at the top level, not inside a folder).

WHAT'S HERE
-----------
index.html ............................ homepage
interior-painting-tucson.html ......... service page
exterior-painting-tucson.html ......... service page
cabinet-refinishing-tucson.html ....... service page
drywall-repair-tucson.html ............ service page
popcorn-ceiling-removal-tucson.html ... service page
light-remodeling-tucson.html .......... service page
painter-marana.html ................... city page
painter-oro-valley.html ............... city page
painter-sahuarita.html ................ city page
painter-vail.html ..................... city page
painter-catalina-foothills.html ....... city page
styles.css ............................ shared design (all colors in :root at top)
favicon.svg ........................... browser/logo icon
sitemap.xml ........................... helps Google find every page
robots.txt ............................ search-engine instructions

TO UPLOAD TO GITHUB
-------------------
Open this folder, select ALL the files inside, and drag them into your GitHub repo
("Add file" > "Upload files"). They must land at the repo root.

FIX THE VERCEL BUILD (one time)
-------------------------------
Your first deploy failed because the old draft had a package.json that made Vercel
try to build a Next.js app. This upload set has NO package.json, so a fresh upload
should deploy as a plain static site. To be safe:
  Vercel > your project > Settings > Build and Deployment
    - Framework Preset: Other
    - Build Command: (leave blank / override off)
    - Output Directory: (leave blank)
  Save, then Deployments > Redeploy.

STILL TO DO BEFORE / AFTER LAUNCH
---------------------------------
1. QUOTE FORM: create a free form at formspree.io, copy your form ID, and in
   index.html replace YOUR_FORMSPREE_ID (in the form's "action") with it.
   Until then, the form opens the visitor's email app addressed to you.
2. EMAIL: info@espinozapaints.com is used on the site — set up that mailbox
   (or point Formspree at whatever inbox you want leads to go to).
3. PHOTOS: replace the gallery placeholder tiles in index.html with real
   before/after job photos.
4. VERCEL ANALYTICS: each page already includes the analytics script tag.
   Just turn on "Analytics" in your Vercel project to start collecting data.
5. GOOGLE: after launch, set up a free Google Business Profile and submit
   sitemap.xml in Google Search Console — biggest driver of local calls.

BRAND
-----
Name: Espinoza Paints  |  Phone: (520) 409-5786  |  www.espinozapaints.com
Colors: copper + teal on charcoal (edit them in the :root block of styles.css).
