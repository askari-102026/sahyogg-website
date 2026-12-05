# Sahyogg website
Plain HTML5, CSS3 and vanilla JavaScript. No build tools.

## Files
- index.html, journey.html, get-involved.html: the three pages
- css/style.css, js/script.js: shared by all pages
- assets/logo.png: your logo (white background removed); assets/images/: your photographs

## Add your photos
Save files in assets/images/ with these names (JPG, about 1200px wide, compressed):
about.jpg, camp.jpg, education.jpg, gallery-1.jpg to gallery-8.jpg (current photos are temporary AI-generated images; replace them with real ones).
Until a file exists, a "Photo placeholder" appears. Edit alt text in the HTML to describe your real photo.

## Run locally
Double-click index.html, or in this folder run `python -m http.server` and open http://localhost:8000

## Deploy on GitHub Pages
1. Create a repository, upload everything in this folder (index.html at the top level).
2. Settings > Pages > Source: "Deploy from a branch", branch main, folder /(root), Save.
3. Your site appears at https://USERNAME.github.io/REPO/ after a minute.

## Connect the forms
Both forms have `data-endpoint=""`. Until you set one, submitting opens the visitor's email app (nothing is faked).
To get real submissions: create a free Formspree (formspree.io) form, then put its URL in data-endpoint of the forms in get-involved.html. Success is shown only if the server accepts the message.

## Check before publishing
- Email: forms and links use sahyoggalld@gmail.com (change it in build-free HTML with find and replace, and in js/script.js).
