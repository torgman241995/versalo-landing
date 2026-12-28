# Versalo

Static landing page for a fictional Shopify translation product. No build step or package installation is required.

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open http://127.0.0.1:8000/ in a browser.

## Demo limits

Validation trims both fields and rejects control characters. Names allow 1–100 Unicode code points. Email uses browser email syntax with a dotted domain, up to 254 characters total and 64 before @. Overlong entries show errors instead of being truncated. Editing after success enables another submission.

## Validate

- At 390px and desktop widths, check that the page fits horizontally and the CTA reaches the form.
- Submit a blank name and malformed email. Check for inline errors and focus on the first invalid field.
- Submit valid dummy details twice. Confirm success without navigation and inspect `window.dataLayer` for exactly one `generate_lead` event with plan `starter` per valid submission. Check the Network panel for no submission requests. The demo clears the fields and has no backend or persistent storage.
- After publishing to GitHub Pages, check the canonical URL and the 1200 × 630 image at its declared Open Graph URL. Run mobile Lighthouse on the published page with a performance target of 90 or higher.
