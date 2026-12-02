# MIKAERAS shop — how it runs

- **Shop**: `index.html` + `products.json` (all products, prices, stock, discounts, settings). Hosted free on GitHub Pages.
- **Admin**: `admin.html` — edits `products.json` and uploads photos straight to this repo («Δημοσίευση»). Free, live in ~1 minute.
- **Payments**: `api/` — a small separate Netlify site (deploy once). It is the only part that needs Stripe.

## Orders & payments (v11, 2 Dec 2026)
The payment/orders service moved to its own repo **agelmet/MIKAERAS-API** (Netlify project `mikaeras-shop`), so shop edits and sales never trigger a Netlify deploy.
- Admin → «Παραγγελίες»: every order with its number (#0001…), status, customer, address, tap-to-call/Viber, ship / paid / delivered / cancel (with e-mails to the customer).
- The panel signs in with a 16-character code checked by the service (PBKDF2); publishing goes through the service too — no GitHub key on her phone.
- `settings.api` in products.json = the service address (empty = demo checkout). `settings.siteUrl` = the live domain once connected.
- Card payment shows only when the service has a Stripe key; IRIS shows only when the IRIS details are filled in (Ρυθμίσεις → Πληρωμές).

## Publishing key for the owner's phone
GitHub → Settings → Developer settings → Fine-grained token → only this repo → Contents: Read and write. Paste it once in the admin when it asks.

## Notes (v4)
- Discount codes are stored as slow salted hashes (PBKDF2). The shop page, the admin and `api/lib/shop.mjs` must use the same function.
- The admin reads the newest `products.json` straight from the repo once the publishing key is set, and keeps unpublished photos in the phone's IndexedDB.
- The admin can be added to the phone's home screen (`admin.webmanifest`).

## Shipping & IRIS (v5)
- Shipping methods live in `settings.shippingMethods` (BOX NOW, FedEx, 2,99€, 2–5 days); editable in Admin → Ρυθμίσεις. Free over `freeShipping`.
- IRIS (mandatory for B2C since 1 Dec 2025): customer pays from their bank app to the shop's IRIS ID (ΑΦΜ/κινητό, set in Admin → Ρυθμίσεις → Πληρωμές). The order arrives by e-mail as "αναμονή πληρωμής" with an order number used as the payment reference; the owner ships once the money is in.
