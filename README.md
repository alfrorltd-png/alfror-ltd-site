# ALFROR LTD — Storefront Preview

Clean, modular static storefront for **ALFROR LTD** (`alfror.com`) covering seven everyday departments and 35 launch-preview products.

## Structure

- `index.html` — Semantic storefront layout (Home, Shop, Product Modal, Basket Drawer, Checkout Enquiry, About, Contact, FAQ, Policies)
- `css/styles.css` — Responsive design system with light/dark mode support
- `js/catalog.js` — 7 categories, 35 SKUs, FAQs, and draft policies
- `js/app.js` — Hash routing, search + autocomplete, filtering/sorting, wishlist, basket (`sessionStorage`), and email enquiry workflows
- `assets/images/` — Brand logo, favicon, hero banner, 7 category images, and 35 product images
- `vercel.json` — Security and asset caching headers for Vercel deployment

## Local Preview

Open `index.html` directly in a browser, or serve locally:

```bash
python -m http.server 8080
```
