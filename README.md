# Kre-8 Digital Solutions website

Multi-page website for Kre-8 Digital Solutions, hosted with GitHub Pages:
https://0211ikevenlouie.github.io/kre-8/

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Services (all 6 service areas, 78 services) | `services.html` |
| Business packages | `packages.html` |
| Process | `process.html` |
| About | `about.html` |
| Service terms | `terms.html` |
| Contact / request a quote | `contact.html` |

## How it's built

- `styles.css` — all styling, responsive down to phone width.
- `script.js` — the shared header, footer and call-to-action band, plus all content that appears in lists: services, packages, process steps, terms, contact details. Change it here once and every page updates.
- `favicon.svg` — browser tab icon.

"Get a quote" buttons link to `contact.html?service=...` so the form opens with that service already selected.

## Before launch

- Put your real phone number, email and social link in the `contact` object at the top of `script.js`.
- Connect the contact form to an email service (for example Formspree or your own backend). Right now it only checks the fields and shows a message.
- Replace the "K8" mark with your real logo if you have one.

## Run locally

Run `python3 -m http.server` in this folder and open http://localhost:8000.
