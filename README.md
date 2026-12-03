# Maison de La Reine — Home

    npm install
    npm run dev      # local development
    npm run build    # hosted site in dist/

## Structure
- index.html            markup of every section
- src/styles/main.css   brand tokens and layout
- src/js/intro.js       entrance (logo, foil, frame opening)
- src/js/hero.js        hero geometry and parallax
- src/js/velvet.js      WebGL velvet and foil
- src/js/shape.js       the emblem frame, shared by the hero and the corridor
- src/js/sections/      one file per interactive section
- src/js/data.js        placeholder content, to move to the CMS

## v12
Home: hero, brand message, selected creations, featured collections (the walk),
craft, three questions (from `faqs` in data.js), appointment invitation, footer with visit details and BRD page links.
The boutique section stays hidden until `visit.photo` in data.js is supplied.
Links marked data-page point to pages not designed yet. Sign in is optional
(pending BRD update). The entrance plays once per visit and again on reload.

## Before production
Final photography with usage rights, copy, store details, brand web fonts,
CMS wiring, the other pages, real URLs and SEO, and testing on real devices.

## v12: Product Details page
- `creation.html?c=<slug>` (BRD-C1-022 to 030): name, reference, description, materials and gemstones, gallery with enlarged view, inquiry and appointment actions. No prices.
- Product content lives in `products` in `src/js/data.js`. Descriptions and specifications are drafts; pictures are placeholders; detail pictures are crops.
- Shared header, footer and drawings are in `src/partials/`.
- `npm run build` builds the hosted site into `dist/` (serve it over HTTP). `PAGE=index npx vite build` or `PAGE=creation npx vite build` makes a single-file copy in `dist-single/`.
- "More creations" on the product page is an addition beyond the BRD.

## Deployment
The repository is connected to Vercel (project maison-de-la-reine). A push to `main` publishes to https://maison-de-la-reine.vercel.app; other branches get preview deployments.

## Request an appointment
- `appointment.html` (BRD-C1-040 to 045). `?c=<creation slug>` or `?house=<collection slug>` fills in the interest (AP-021).
- Required fields: name, email, phone. Interest, date, time and message are optional.
- Front end only: saving the record, notifying staff and the acknowledgment email (BRD-C1-046 to 048) are not built.
- The interest, date and time drop-downs are custom (`src/js/appointment/pickers.js`). Times run 10:00 to 20:00 in half hours until `visit.hours` in data.js is supplied.

## Contact Us
- `contact.html` (BRD-C1-032 to 036): store details from `visit` in data.js, and the general inquiry form (name, email, subject, message required; phone optional).
- `?c=<creation slug>` fills the subject and keeps the creation with the inquiry (AP-021).
- Both forms share `src/js/forms.js` and `src/styles/forms.css`. Front end only (BRD-C1-037 to 039 not built).

## Collections

- `collections.html` lists every collection in `data.js` with its picture, introduction and a way in. `collection.html?c=<slug>` shows one collection: description, its creations (products whose `house` matches the collection name), and the next collection.
- A collection with no creations shows a short "will be shown here soon" note. The `description` texts are draft wording for the client to replace.
- Header, footer medallions, the walk on the home page and the house link on each product page all point to these pages.

## About the Maison

- `about.html` shows the brand text from the brand guidelines (story, purpose, vision, mission, craftsmanship). In the live site the text and pictures come from the CMS (BRD-C1-014, 015). The header, footer and home links point to it.
- The page is staged on scroll: a full-screen opening picture, a story that passes beside a fixed picture, a pinned three-line promise, purpose / vision / mission that lay themselves over one another, and a closing sentence that lights word by word. The markup stays plain text; the movement is in `src/js/about/page.js`, and reduced-motion users get the same content without it.

## FAQs, Privacy Policy, Website Terms, 404
`faqs.html`, `privacy.html` and `terms.html` share one template (`src/js/info/page.js`, `src/styles/info.css`) filled from `faqs` and `legal` in `src/js/data.js`. The legal wording is placeholder text that shows the layout: the client supplies and approves the final version (BRD-C1-050, BRD-C1-052). `404.html` is the page-not-found screen; hosting serves it for unknown addresses.

## The emblem frame
The frame is kept for the big moments: the logo, the home opening, the doors on the Collections overview and the opening onto the crown that ends the About page. Everywhere else a picture is a plain plate (`plate()` in `src/js/collections/door.js`) with a fine rose-gold line set inside it, so the shape does not wear out.
