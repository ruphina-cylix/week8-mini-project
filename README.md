# Daybreak Coffee

A React + TypeScript e-commerce frontend built for the Week 8 Mini Project (AIM-FSDAI).

## Product

Daybreak Coffee is a small online storefront for six flavors of ready-to-drink bottled coffee. Customers can browse flavors, read product details, and manage a shopping cart. My Capstone is not an e-commerce project, so this is a separate concept.

This is a **frontend demo**. It does not take orders or payments.

## Tech Stack

- **React + TypeScript** for the interface and typed product/cart data
- **Vite** for local development and building
- **React Router** for the three page routes
- **Zustand** for shared cart state, saved in the browser with its `persist` middleware
- **shadcn/ui** for buttons, cards, badges, inputs, and separators
- **Tailwind CSS** for responsive styling

## Pages

- **Product Listing (`/`)** — Shows all six bottled coffees, with search and category filters. Each product links to its detail page and has an Add button.
- **Product Detail (`/products/:id`)** — Shows a larger illustration, description, price, bottle size, and Add to cart button.
- **Cart (`/cart`)** — Shows added products, quantity controls, remove and clear actions, and a calculated total. Cart contents survive a page refresh in the same browser.

## Setup

Install [Node.js](https://nodejs.org/) and npm, then run these commands in a terminal:

```bash
git clone https://github.com/ruphina-cylix/week8-mini-project.git
cd week8-mini-project
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173/`.

To check the production build and code style:

```bash
npm run build
npm run lint
```

With the development server running and Google Chrome installed, `npm run verify:ui` checks the pages, cart actions, refresh persistence, and mobile overflow. It also refreshes the screenshots below.

## Screenshots

### Product Listing

![Product listing page showing six bottled coffee flavors](screenshots/product-listing.png)

### Product Detail

![Classic Latte product detail page](screenshots/product-detail.png)

### Cart

![Cart page showing two flavors, quantity controls, and order total](screenshots/cart.png)

### Mobile views

![Mobile product listing](screenshots/mobile-product-listing.png)

![Mobile cart](screenshots/mobile-cart.png)

## Where to Start Reading the Code

- `src/data/shop.ts` holds the store text and sample products.
- `src/types/product.ts` defines the `Product` and `CartItem` interfaces.
- `src/store/cart-store.ts` holds the Zustand cart actions.
- `src/pages/` contains the three required pages.
- `src/components/` contains reusable page pieces and shadcn/ui components.

The product illustrations are local SVG files in `public/products/`.

## How the Code Works

- **Components** are reusable pieces of a React page. The same product card appears on the listing and detail pages.
- **Interfaces** describe what information a product and cart item must contain. TypeScript checks these shapes before the app builds.
- **Zustand** keeps cart items in one shared store, so the header and cart page stay in sync.
- **Routes** connect URLs to pages. The product detail route uses the product ID in the URL to find the right coffee.
