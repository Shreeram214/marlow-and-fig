# Marlow & Fig — Modern American Bistro Website (Demo, US/International edition)

**Seasonal plates, slow evenings.**

**Live demo:** https://marlow-and-fig-demo.pages.dev

A complete, responsive, multi-page website for a fictional modern bistro on South Congress in **Austin, Texas**, priced in **US dollars**. It's the international edition of the restaurant demo, made for US, UK and European clients. (The Indian edition, *The Urban Plate*, lives in `../restaurant-website` and is unchanged.)

Built with plain **HTML5, CSS3 and vanilla JavaScript**: no frameworks, no build step, no backend.

> ⚠️ **Demo content:** Marlow & Fig is a fictional business. The address, phone number (a reserved 555 number), offers, reviews, ratings and prices are sample content. Forms, the online order checkout and gift card checkout don't send, store or charge anything.

---

## Pages

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Hero, story, 6 favorite dishes with dietary labels, cuisines, why us, events mosaic, reviews, specials, order + gift card promo, hours, gratuity note, **Restaurant JSON-LD** |
| About | `about.html` | Story, timeline, mission, chef and team, sourcing, the space |
| Menu | `menu.html` | 41 dishes in 8 categories, search, **dietary filters** (Vegan, Vegetarian, Gluten-free, Dairy-free, Nut-free; combine any), Favorites toggle, **$ / € / £ switcher**, allergen notice, **Menu JSON-LD**, deep links (`menu.html?cat=drinks`, `?diet=vg,gf`, `?popular=1`) |
| Order Online | `order.html` | Pickup or curbside, pickup times from real opening hours (Austin time), cart saved in the browser, tip (none/15/18/20%), Texas sales tax 8.25%, **test-mode checkout** |
| Events | `events.html` | Private dining, celebrations, corporate, 3 packages with per-person prices, spaces table, demo enquiry form |
| Gift Cards | `gift-cards.html` | Amount ($25–$250 or custom $10–$1,000), 4 designs, live card preview, delivery date, message, **test-mode checkout** |
| Gallery | `gallery.html` | 24 photos, 6 filters, lightbox |
| Reservations | `reservation.html` | Brunch / lunch / dinner slots from opening hours, closed Mondays, US or international phone check, 12-hour times, demo confirmation (no booking made) |
| Contact | `contact.html` | Contact cards, demo form, hours with live open/closed status (Central Time), parking and directions, FAQ (tipping, accessibility, dogs) |
| Accessibility | `accessibility.html` | Accessibility statement: venue access and the website's WCAG 2.2 AA approach, with how to get help |
| QR Table Menu | `qr-menu.html` | Phone menu opened from a table QR code (`/qr-menu?table=12`): diet filter, currency switcher, shortlist with total |
| Table QR Codes | `qr-codes.html` | Staff tool: printable QR table cards (6 per US Letter page) |
| 404 | `404.html` | Custom not-found page |

## What's different from the Indian edition

- US formats: `$` prices, 12-hour times, `(512) 555-0142` phone, US address and spelling, Central Time open/closed status.
- Removed India-specific parts: ₹, +91, Pune, WhatsApp links, veg/non-veg legal marks, GST and Jain notes.
- Western and global menu; dietary labels **VG V GF DF N** instead of veg/non-veg dots.
- Gratuity and sales tax notes (18–20% customary; 20% service charge for parties of 8+).
- New pages: online ordering, gift cards, events & private dining, accessibility statement.
- New palette (oat cream, charcoal, muted fig, brass, sage) and fonts (Fraunces + Manrope).

## Currency switcher

- Prices are stored in **US dollars** in `js/menu-data.js`.
- The `$ / € / £` toggle (menu, QR menu, order, events) converts with **fixed demo rates** in `js/currency.js` (`$1 = €0.92 = £0.79`). Change them in `RATES`.
- The choice is saved in `localStorage` (`mf-currency`) and applies on every page. A note explains that charges are always in USD; checkout totals always show USD.
- Any element with `data-usd="12"` is converted automatically.

## Dietary filters and labels

Each dish has a `diet` list in `js/menu-data.js`: `vg` vegan, `v` vegetarian, `gf` gluten-free, `df` dairy-free, `n` contains nuts. Vegan dishes are treated as vegetarian automatically. "Nut-free" hides any dish with `n`.

Filtering uses the `hidden` attribute, and `css/style.css` keeps the rule `[hidden] { display: none !important; }` so hidden items stay hidden even when a component sets `display`.

## Ordering and gift card checkout (test mode)

`js/checkout.js` shows a card checkout that looks real but can't take payments: the card fields are **read-only** and pre-filled with the public test card `4242 4242 4242 4242`, nothing is sent anywhere, and the confirmation clearly says no payment was made. To make it real, replace it with a hosted checkout (for example Stripe Checkout or Square) called from a server or Cloudflare Worker. Never take card numbers in your own form.

## Structured data (SEO)

- `index.html`: schema.org `Restaurant` (address, phone, hours, price range, cuisines, accessibility features).
- `menu.html`: schema.org `Menu` with every section and item, USD prices and `suitableForDiet` (vegan, vegetarian, gluten-free).

The menu JSON-LD is static so search engines can read it. **If you change `js/menu-data.js`, update the JSON-LD in `menu.html` too.**

## Project structure

```
restaurant-website-intl/
├── index.html  about.html  menu.html  order.html  events.html  gift-cards.html
├── gallery.html  reservation.html  contact.html  accessibility.html  404.html
├── qr-menu.html  qr-codes.html
├── css/
│   ├── style.css        # design system + core components
│   ├── responsive.css   # breakpoints
│   ├── animations.css   # reveal + keyframes, reduced-motion support
│   ├── qr-menu.css      # mobile QR table menu
│   └── intl.css         # dietary badges, currency switcher, cart, checkout, gift cards, events
├── js/
│   ├── main.js          # nav, hours (Austin time), phone check, demo forms, toast
│   ├── menu-data.js     # shared menu data (41 dishes, USD, dietary flags)
│   ├── currency.js      # $ / € / £ display
│   ├── menu.js          # menu filters and search
│   ├── order.js         # online ordering cart
│   ├── checkout.js      # test-mode checkout (order + gift cards)
│   ├── gift-cards.js    # gift card builder
│   ├── events.js        # events enquiry helpers
│   ├── qr-menu.js  qr-codes.js  gallery.js  reservation.js
├── assets/icons/favicon.svg
├── assets/images/{hero,food,interior,gallery}/   # local WebP photos
├── _headers  robots.txt  sitemap.xml
```

Opening hours live in one place: `MF_HOURS` at the top of `js/main.js` (used by the open/closed badge, reservations and pickup times). Update the hours text in the HTML too if you change them.

## Run locally

Double-click `index.html`, or run a local server from this folder:

```powershell
python -m http.server 8792
```

Then open http://localhost:8792.

## Deploy to Cloudflare Pages

Framework preset **None**, no build command, output directory `/`. The site assumes the URL `https://marlow-and-fig-demo.pages.dev` in canonical links, `og:image`, `sitemap.xml`, `robots.txt`, the JSON-LD and `MF_SITE_URL` in `js/main.js` (used in QR codes when running locally). Change them all if you deploy somewhere else.

## Images

Photos are local WebP files in `assets/images/`, from [Unsplash](https://unsplash.com) (free to use under the Unsplash License), reused from the original demo. Dishes were chosen to match the photos. Texas-specific photos (brisket, tacos, pecan pie and so on) could be added later.
