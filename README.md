# Yashora Tours and Travels website (demo)

React + Vite single-page site: booking search (cabs, holidays, flights, hotels, airport transfers), offers, trending holidays, fleet, lead capture popup and enquiry form.

- `npm install` then `npm run dev` to work locally, `npm run build` to build.
- Content (photos, destinations, fleet, offers, airlines, hotels, contact) lives in `src/data.js`.
- Leads: set `LEAD_ENDPOINT` in `src/data.js` (Formspree, Google Apps Script, CRM webhook) to receive enquiries. Until then they are stored in the visitor's browser; open `#leads` on the site to see the ones from your browser.
- Deploys to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`). If the repo name changes, update `base` in `vite.config.js`.
- Photos from Pexels (free licence). Prices, offers and contact details are samples.
