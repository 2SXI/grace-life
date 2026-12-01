# Apostle Blessing Chigodora: Official Website

## Project Overview
Multi-page static website for Apostle Blessing Chigodora / GraceLife Network (Harare, Zimbabwe; UK; Johannesburg; Cape Town). 12 pages plus a 404: home, about, events, locations, resources, testimonies, gallery, prayer, invite, partner, faq, contact. Includes SEO metadata, JSON-LD schema, sitemap, and same-page form thank-you states.

## Tech Stack
Plain HTML, CSS and vanilla JavaScript. No framework and no build step. Google Fonts (Marcellus, Figtree). Forms by FormSubmit.co. Google Maps embed on the contact page.

## Installation
No dependencies. Clone or unzip the folder.

## Environment Variables
None. Configuration lives in the files:
- **Domain:** currently `https://blessingchigodora.org`. Change everywhere with `python3 tools/set-domain.py https://your-domain`.
- **Form email:** `info@blessingchigodora.org` (in each form's `action` and in `main.js`).
- **WhatsApp:** `263783283599` (links across pages).

## Development
Serve locally: `python3 -m http.server 8000` then open http://localhost:8000. Edit the HTML and `style.css` directly.
- Events: edit the `<article class="ev" data-date="YYYY-MM-DD">` cards in `events.html`. Past events move to "Celebrating what God has done" automatically.
- Testimonies: add `<blockquote>` items inside `#testi` in `testimonies.html`.
- Welcome section currently shows the Liberation Night highlights video. Giving links on `partner.html` (Flutterwave, PayPal) are placeholders: replace them with the real links.
- Service times: update the "to be confirmed" lines in `locations.html`.

## Build Process
None. The folder is the production build. Before deploying, update `sitemap.xml` `<lastmod>` dates after content changes.

## Deployment
Upload the folder contents to the web root.
- **Netlify / Cloudflare Pages:** drag and drop. `_headers` supplies security and cache headers.
- **cPanel / Apache:** upload to `public_html`. `.htaccess` forces HTTPS, sets headers, caching, compression and the 404 page.
- Enable HTTPS, then submit `sitemap.xml` in Google Search Console.
- **First submission:** submit each form once and confirm the FormSubmit activation email, otherwise messages are not delivered.

## Maintenance
- Add and remove events as they pass; refresh `sitemap.xml` dates.
- Test every form after any domain or email change.
- Keep images under about 300 KB (JPEG, quality about 80) and always set `width`, `height` and `alt`.
- If the CSP in `_headers` / `.htaccess` blocks a new third-party embed, add its domain deliberately.
