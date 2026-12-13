# Kre-8 Digital Solutions website

One-page website for Kre-8 Digital Solutions: layout and publication design, graphic design and branding, website development, website design and UI/UX, digital marketing and SEO, and video editing and production.

## Files

- `index.html` — page structure and fixed copy
- `styles.css` — all styling (responsive down to phone width)
- `script.js` — service, package, process and terms content, plus the tabs, mobile menu and contact form

To edit a service, package or term, change its entry in `script.js`.

## Before launch

- Replace the placeholder phone number, email and social handle in `index.html` (top bar and contact section).
- Connect the contact form to an email service (for example Formspree, Netlify Forms or your own backend). Right now it only checks the fields and shows a message.
- Add your real logo if you have one (the header and footer currently use a "K8" mark).

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)`.
