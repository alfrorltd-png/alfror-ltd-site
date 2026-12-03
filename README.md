# ALFROR LTD — Storefront Preview

Modern British retail storefront for **ALFROR LTD** (`https://www.alfror.com/`) covering seven everyday departments and 35 pre-launch preview SKUs.

## Architecture

- `index.html` — Semantic storefront (Home, Shop, Product Detail Modal, Basket Drawer, Pre-Launch Checkout Enquiry, About, Contact, FAQ, Policy pages), Schema.org JSON-LD, Open Graph tags, and non-blocking typography loading
- `css/styles.css` — Five-tier glassmorphism design system (`glass-crystal`, `glass-frosted`, `glass-layered`, `glass-dark`, `glass-liquid`) with `prefers-reduced-transparency`, `prefers-reduced-motion`, dark mode, and WCAG AA contrast tokens
- `js/catalog.js` — Seven categories, 35 SKUs with responsive WebP `srcset` metadata and asset source flags, FAQs, and pre-launch policy drafts
- `js/app.js` — History-backed hash routing (`#home`, `#shop`, `#category/<id>`, `#product/<id>`, `#wishlist`, `#policy/<key>`), desktop/mobile search autocomplete, inline search clear, dynamic SEO titles/JSON-LD, wishlist, `sessionStorage` basket, and enquiry forms
- `assets/images/` — Responsive WebP assets (`400w`/`480w`/`640w`/`800w`/`880w`/`1024w`/master) plus `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, and `hero-og.jpg`
- `vercel.json` — Security headers and immutable caching rules for `/assets/*`

## Local Preview

```bash
python -m http.server 8080
```
