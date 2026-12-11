# GreenLife Bamboo – customer storefront prototype

A frontend-only React (Vite) prototype of a consumer e-commerce site for GreenLife Bamboo, structured after boAt Lifestyle: offer bar, mega-menu header, hero carousel, category circles, tabbed product rails, slide-in cart and sticky add-to-cart.

There is no backend. Cart, orders and combos are stored in the browser's `localStorage`, so a demo survives a page refresh.

## Run locally

```powershell
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```powershell
npm run build
```

The static site lands in `dist/`. Asset paths are relative and routing uses hash URLs (`/#/products/...`), so `dist/` works on any static host with no rewrite rules.

## Deploy (free options)

- **Netlify:** drag the `dist` folder onto https://app.netlify.com/drop.
- **Vercel:** `npx vercel` in this folder (framework: Vite, output: `dist`).
- **GitHub Pages:** push `dist/` to a `gh-pages` branch, or use the official Pages action.
- **Cloudflare Pages:** build command `npm run build`, output directory `dist`.

## What's in it

| Area | What it does |
| --- | --- |
| Home | Hero carousel with a bamboo-stalk slide indicator, category circles, tabbed product rail, combo promo, home decor showcase, shop by need, plastic-savings calculator, grove-to-pack process |
| Collections | Category filter (multi-select, works across categories), home decor sub-type, price bands, rating, sort, search results, mobile filter sheet |
| Product page | Gallery, size and pack selection with live price, quantity, Add to cart / Buy now, pincode delivery check, specs, related rails, sticky add-to-cart bar |
| Cart | Slide-in drawer, quantity edit, free-delivery meter, savings |
| Checkout | Address form with validation, UPI / card / COD choice (demo, no payment) |
| Your orders | Header button, order list, order detail, demo tracking timeline (Confirmed → Packed → Shipped → Delivered over the first hour), cancel and buy again |
| Build a combo | Pick up to 6 products from different categories; 5% / 10% / 15% off tiers; ready-made boxes; adds to cart as one bundle |
| Bamboo home decor | New category with four sub-ranges: Home décor & lighting, Kitchen & dining, Stationery & office, Personal care & hygiene (9 products, prices per the brief) |

## Data and images

- Product families, sizes, starting prices, company details and photos of the existing range come from greenlifebamboo.in (`public/images/gl/`).
- Home decor photos are from Unsplash (free licence), in `public/images/decor/`. The ball pen and seed pencil photos are close stand-ins (a bamboo pen holder, wooden pencils), and two comb photos show small third-party engravings; swap in real product shots before going live.
- Ratings, review counts and pack prices beyond the published "from" prices are demo values. Edit them in `src/data/catalog.js`.
