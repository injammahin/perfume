# Afrobeautyshop — React + Tailwind storefront demo

A modern, responsive static perfume e-commerce concept inspired by the information architecture and luxury pacing of niche fragrance stores, but intentionally redesigned as an original visual system for **Afrobeautyshop**.

## Stack

- React 18
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React icons

## Included pages

- Home
- All products / shop + filters + search + sorting
- Product detail + size selector + quantity + accordions
- Collections
- Wishlist
- Cart
- Checkout
- Demo order success
- About
- Contact
- Journal
- Account UI
- FAQ
- Shipping & returns
- Privacy policy
- Terms & conditions
- 404

## Demo interactions

- Header hides smoothly on scroll down and reappears on scroll up
- Desktop dropdown navigation + mobile drawer
- Search overlay
- Cart drawer
- Cart and wishlist persisted with localStorage
- Product filtering and sorting
- Product size pricing
- Responsive checkout UI
- Front-end-only order success flow
- Toast notifications
- Hover/scroll animations and product image zooms
- Cards use a 7px radius throughout the main UI

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Important demo note

This is a **static front-end client demo**. Payment, authentication, contact submission, inventory and order creation are intentionally not connected to a backend. The checkout uses placeholder card fields and never sends or stores card data.

## Images

- Product bottle artwork is original vector artwork included locally in `/public/products`.
- A small number of editorial stock-photo URLs point to free Unsplash images. For a production launch, download approved final campaign photography into the project and update the URLs in `src/data/products.js`.

## Where to customize

- Product/catalog data: `src/data/products.js`
- Brand colors/fonts: `tailwind.config.js`
- Shared CSS and reusable button styles: `src/index.css`
- Header/navigation: `src/components/Header.jsx`
- Homepage: `src/pages/HomePage.jsx`

## Backend-ready next step

The current `StoreContext` can be replaced or extended with a Laravel/Node/Shopify API for products, inventory, cart, customers, payment and order creation without changing the overall page structure.

## Runtime fix + fragrance preloader

This build includes the browser-runtime fix for the React `useEffect` cleanup error that could leave the page blank in development. `ScrollToTop` now uses a block-bodied effect and returns no accidental value, localStorage effects follow the same safe pattern, and the React Router v7 future flags are enabled for the installed v6 router to remove the two upgrade warnings.

The initial visit now also displays a custom AFROBEAUTYSHOP fragrance preloader for about 1.65 seconds. It uses a minimal perfume-bottle animation, fragrance particles, a moving loading line, a soft grid and brand typography. The page fades in after the loader and scrolling is locked only while the loader is visible.


## Real photography update

This build replaces the original generated SVG bottle placeholders with local JPEG perfume photography. Product cards, product details, collections, the journal and the homepage editorial areas now use locally bundled images so the storefront does not depend on third-party hotlinks at runtime.

- Product card radius remains `7px`.
- All 12 product images live in `public/images/products/`.
- Homepage/collection/editorial imagery lives in `public/images/editorial/`.
- The original placeholder product SVG directory has been removed.
- A graceful image fallback is included in product cards and product detail pages.

The product names and prices are fictional demo data. Before a production launch, replace any client-supplied reference photography with assets the store has commercial rights to use.
