# Sahyogg website

Website for Sahyogg, a girls' education and skill-development NGO in Prayagraj. Built with plain HTML5, CSS3, vanilla JavaScript and SVG. No frameworks and no build step.

## Structure (repository root)
```
index.html            Home
journey.html          Our Journey
get-involved.html     Get Involved
favicon.ico
css/style.css         shared styles
js/script.js          shared scripts (menu, scroll animations, lightbox, forms)
assets/
  logo.png            Sahyogg logo
  favicon-192.png, apple-touch-icon.png, og-image.jpg   icons and social-share image (made from the logo)
  images/             about, camp, education, gallery-1 ... gallery-8 (.jpg)
```
All paths are relative, so the site works at any URL, including a GitHub Pages project URL.

## Run locally
Open `index.html`, or run `python -m http.server` in this folder and visit http://localhost:8000

## Publish with GitHub Pages
1. Push this repository with `index.html` at the top level (as it is now).
2. Go to Settings > Pages > Build and deployment.
3. Source: "Deploy from a branch". Branch: `main`. Folder: `/ (root)`. Save.
4. After a minute the site is live at https://askari-102026.github.io/sahyogg-website/

## Replacing photos
Photos are temporary AI-generated images. Replace a file in `assets/images/` with a real photo of the same name and update the `alt` text in the HTML. Keep the `width` and `height` attributes equal to the new image's pixel size.

## Forms
The contact and volunteer forms open the visitor's email app, addressed to sahyoggalld@gmail.com, with the entered details filled in. Nothing is sent until the visitor presses Send there. If you later want real submissions, set `data-endpoint` on the forms to a form service URL.

## Content to review
Journey page text was supplied by the NGO; update it directly in `journey.html`. Donation details (UPI, bank, payment links) have not been added. Add them only when official details are available.
