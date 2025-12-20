# Rijksmuseum Guided Tours – Static Affiliate Mockup

This is a small, static multi-page mockup for an affiliate-style website promoting guided tours of the Rijksmuseum in Amsterdam.

## Pages

- `index.html` – Landing page with hero section, key benefits, and featured tours.
- `tours.html` – Comparison-style list of several tour types (highlights, private, family, combo).
- `about.html` – Explains who is behind the site and the affiliate model.
- `contact.html` – Static contact form and guidance (form is non-functional in this mockup).

All pages share a consistent navigation bar and footer.

## Styling & Behavior

- Global styling is in `assets/styles.css` (modern, dark UI with accent colors and responsive layout).
- Light JavaScript in `assets/main.js`:
  - Automatically sets the current year in the footer.
  - Enables smooth scrolling for same-page anchor links.

## Running the Site

Because this is a pure static site:

- Open `index.html` directly in your browser (e.g. drag-and-drop onto a browser window), or
- Serve the folder with a simple static server, for example:

  ```bash
  cd /Users/arjain/Documents/affiliate
  python -m http.server 8000
  ```

  Then visit `http://localhost:8000` in your browser.

## Customization

- Replace placeholder copy (tour descriptions, prices, and partner buttons) with your real affiliate links and details.
- Adjust the color palette, fonts, or layout via `assets/styles.css`.
- Wire the contact form in `contact.html` to an email service or backend if you deploy this beyond a mockup.


