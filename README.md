# I Panel LLC — Website Frontend

A frontend-only React + Vite ecommerce site for I Panel LLC (Portland, Oregon). Built to be
deployed as a static production build on Hostinger, with clean integration points for a future
payment provider, contact-form email service, and real address-validation API.

---

## 1. Project Structure

```
ipanel-website/
├── index.html
├── package.json
├── vite.config.js
├── .env.example              # Copy to .env.local for local dev
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx                # Route definitions
    ├── main.jsx                # Entry point (Router + BagProvider)
    ├── components/              # Reusable UI building blocks
    │   ├── Navbar.jsx / Footer.jsx
    │   ├── Button.jsx / SectionHeader.jsx / Modal.jsx / Toast.jsx
    │   ├── ProductCard.jsx / ProductGrid.jsx / QuantitySelector.jsx
    │   ├── BagDrawer.jsx / OrderSummary.jsx
    │   ├── CheckoutForm.jsx / ContactForm.jsx / DeliveryValidator.jsx
    │   ├── ProjectCard.jsx / TestimonialCard.jsx
    │   ├── PlaceholderPanel.jsx  # Stand-in for real photography
    │   └── Reveal.jsx            # Scroll fade-in wrapper
    ├── pages/                   # One file per route
    │   ├── Home.jsx / Shop.jsx / ProductDetail.jsx
    │   ├── LocalProjects.jsx / DeliveryContact.jsx
    │   ├── Bag.jsx / Checkout.jsx / OrderConfirmation.jsx
    │   └── NotFound.jsx
    ├── data/                    # Centralized content
    │   ├── products.js           # ALL product info lives here
    │   ├── projects.js           # Local Projects page content (placeholder)
    │   └── testimonials.js       # Testimonials (placeholder)
    ├── config/
    │   ├── siteConfig.js          # Business name, contact info, social links
    │   └── delivery.js            # Supported state / ZIP codes / messages
    ├── hooks/
    │   ├── BagContext.jsx         # Shopping bag state + localStorage
    │   ├── useScrollReveal.js
    │   └── useSeo.js              # Per-page <title> / meta description
    ├── utils/
    │   ├── validateDeliveryAddress.js  # Core delivery-area rule (UI-independent)
    │   ├── validators.js               # Email / phone / ZIP / currency helpers
    │   ├── orderService.js             # Order submission integration boundary
    │   └── contactService.js           # Contact form integration boundary
    ├── styles/
    │   ├── tokens.css             # Design tokens (color, type, spacing, motion)
    │   └── global.css             # Base styles, layout utilities
    └── assets/images/{hero,products,accessories,projects,general}/
        (empty — see "How to Change Images" below)
```

---

## 2. How to Run Locally

Requires Node.js 18+.

```bash
cd ipanel-website
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

## 3. How to Build for Production

```bash
npm run build
```

Output goes to `ipanel-website/dist/`. Preview the production build locally with:

```bash
npm run preview
```

## 4. How to Deploy to Hostinger

1. Run `npm run build` locally (or in your CI).
2. In Hostinger's **hPanel → File Manager** (or via FTP/SFTP), upload the **contents** of the
   `dist/` folder — not the `dist` folder itself — into `public_html/` for your domain.
3. Because this is a single-page app using React Router, configure Hostinger to serve
   `index.html` for unknown paths (client-side routes like `/shop/panel-01`). If Hostinger's
   hosting is Apache-based, add a `.htaccess` file at the root of `public_html/` with:

   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

4. Point your domain (managed in Hostinger) at the hosting account, and enable SSL from hPanel.
5. Business email through Hostinger is independent of this frontend — set it up in hPanel and
   put the address in `src/config/siteConfig.js` (see below).

## 5. Environment Variables

Copy `.env.example` to `.env.local` for local development:

```bash
cp .env.example .env.local
```

Only variables prefixed `VITE_` are exposed to the frontend — never place a secret key (payment
secret key, private API key, email password) in a `VITE_` variable. Secret keys belong in a
server-side integration (see Section 10 below).

---

## 6. How to Change Products and Prices

All product data lives in **one file**: `src/data/products.js`.

- **Name, price, description, category** — edit the object fields directly.
- **Prices** — the `price` field is a plain number (USD). Every current price is a clearly
  flagged **demo placeholder** (`isPlaceholderPrice: true`) since real pricing wasn't supplied.
  Update the number and you can remove the flag once confirmed.
- **Specifications** — fields starting with `ADD_` are unconfirmed and intentionally not shown
  on the Product Detail page. Replace the placeholder text with real values and they'll appear
  automatically.

## 7. How to Change Images

No product photography was supplied for this build, so every image on the site is currently a
styled `<PlaceholderPanel />` component (a wood-slat pattern with a label and an "Image
placeholder" tag) rather than a fake stock photo.

To add real photos:

1. Drop image files into the matching folder under `src/assets/images/`:
   `hero/`, `products/`, `accessories/`, `projects/`, `general/`.
2. In the relevant component (e.g. `ProductCard.jsx`, `Home.jsx`), replace the
   `<PlaceholderPanel ... />` usage with a standard `<img src={...} alt={...} />`, importing the
   image at the top of the file (Vite handles image imports natively).
3. Product images specifically: import each image inside `ProductCard.jsx` / `ProductDetail.jsx`
   and map it from `product.image` (the id string already stored on each product, e.g.
   `"panel-01"`), since `products.js` is plain data and shouldn't hold JSX imports directly.

## 8. How to Change Business Information

Edit `src/config/siteConfig.js`:

- `contact.phone`, `contact.email` — replace the `ADD_PHONE_HERE` / `ADD_EMAIL_HERE` placeholders.
- `social.facebook` — already set to the business's Facebook page; add more links as available.
- `hours.weekdays` — replace the placeholder once hours are confirmed.
- `seo.siteUrl` — update once the domain is live.

This file is imported by the Navbar, Footer, and Delivery & Contact page, so one edit updates
the whole site.

## 9. How to Change the Delivery / Service Area

Edit `src/config/delivery.js`:

- `supportedState` — the two-letter state code allowed for delivery (currently `"OR"`).
- `supportedZipCodes` — **replace this demo list with the business's confirmed ZIP codes.** The
  current list is Portland-area ZIP codes used only so the checkout flow can be fully tested.
- `messages` — the exact copy shown for valid / invalid / incomplete address states.

The actual rule lives in `src/utils/validateDeliveryAddress.js` — a small, UI-independent
function (`validateDeliveryAddress(address)`) used by both the Checkout page and the standalone
"Check Delivery Availability" tool on the Delivery & Contact page. If the business later wants
something more precise than a ZIP list (e.g. a radius or a real geocoding lookup), only this one
function needs to change.

---

## 10. Future Integrations

This is intentionally a **frontend-only** build. Three integration points are already wired up
with clear boundaries so a backend can be connected later without restructuring the app:

### Payment (`src/utils/orderService.js`)

`submitOrder(order)` currently validates the order shape and returns a simulated success
response — **no real payment is processed, and the UI never claims a payment succeeded.** To
connect a real provider (Stripe, PayPal, etc.):

1. Stand up a small secure backend endpoint on Hostinger (or elsewhere) that accepts the order
   payload and creates a payment session with your provider using its **secret** key.
2. Replace the body of `submitOrder` with a `fetch()` call to that endpoint.
3. On success, return the real order ID and payment status from your backend instead of the
   `DEMO-...` identifier.

The full intended flow (already reflected in the Checkout → Confirmation pages) is:

```
Checkout → validate customer → validate delivery → prepare order →
payment provider → successful payment → order confirmation
```

### Contact Form (`src/utils/contactService.js`)

`submitContactMessage(formData)` currently simulates success/failure so all UI states (loading,
success, failure) can be tested. Connect a real email service (Hostinger business email via a
small mail script, or a provider like Resend/EmailJS/Formspree) by replacing the body of this
function with a real API call.

### Address Validation (`src/utils/validateDeliveryAddress.js`)

Currently checks state + a configured ZIP list. To connect a real geocoding/address-validation
API (Google Maps, Mapbox, etc.) later:

1. Any **public** client key can go in `.env.local` as a `VITE_...` variable.
2. Any **secret** server key must live in a server-side integration, not in this frontend.
3. Update `validateDeliveryAddress` to call your chosen provider and keep returning the same
   `{ valid, message, reason }` shape — no other file needs to change.

---

## 11. What's Deliberately Not Included

Per the project brief, this build intentionally does **not** include: user accounts, a wishlist,
a loyalty program, complex filtering/search, an admin dashboard, inventory management, a blog, a
notifications system, or a reviews backend. Local Projects and testimonials use clearly marked
placeholder content until the business supplies real project photography and reviews.

## 12. Manual QA Checklist

- Navigation: every navbar/footer link, mobile hamburger menu, active states — done
- Shop: all 4 panels + 4 accessories render, Add to Bag, product detail pages — done
- Bag: add / remove / quantity +/− / subtotal / empty state / persists across refresh
  (localStorage) — done
- Checkout: required-field validation, invalid email/phone/ZIP, valid vs. unsupported delivery
  address blocks submission — done
- Contact form: validation, loading, success, failure states — done
- Responsive: desktop, tablet (~768–980px), mobile (~375–560px) — done
- `npm run build` completes with no errors — done
