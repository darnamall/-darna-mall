# DARNA MALL Social Preview Worker

This is the reviewed source for the existing darna-mall-social-preview Worker.

## Changes
- Product preview HTML now declares the corresponding product permalink on https://app.darnamall.tn/ as canonical.
- The redirect no longer targets the retired GitHub Pages URL.
- Product JSON-LD includes name, description, image(s), SKU, category, TND offer price, availability, and seller.
- Public store, product, and public-profile records are read through existing public Firestore rules.

## Deployment
This folder is source-only in this pull request. It does not deploy the Worker or change any Cloudflare route, DNS record, or production setting. Review worker.js, then deploy it to the existing darna-mall-social-preview Worker through the approved Cloudflare workflow. Verify /health and one known /p/{storeId}/{productId} URL, including its canonical link and Product JSON-LD.

Do not create a new Worker or change routes as part of this source change.
