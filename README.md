# LUXEstore — Headless Shopify Front-end

A premium, high-performance headless e-commerce storefront built with **Next.js 15**, **GraphQL**, and the **Shopify Storefront API**.

## Why Headless?
Traditional Shopify themes are great, but they can be limiting and slow. This project decouples the front-end (presentation) from the back-end (commerce engine) to gain:
- **Instant Loads:** Using Next.js App Router and Server Components.
- **Total Design Freedom:** Full custom UI without Liquid liquid constraints.
- **Top-tier SEO:** Server-rendered pages with optimized metadata for every product.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **API:** Shopify Storefront API (GraphQL)
- **Styling:** Tailwind CSS v4 (with custom design system)
- **Data Fetching:** GraphQL Request with ISR (Incremental Static Regeneration)
- **Deployment:** Vercel

## Core Features
- **Dynamic Catalog:** Fetches products in real-time from Shopify.
- **Server-Side Search:** Instant, SEO-friendly search results.
- **Checkout Flow:** Handled via Shopify's secure, PCI-compliant checkout.
- **Responsive Design:** Premium mobile-first experience with custom animations.
- **Demo Mode:** Built-in mock data fallback for development without API keys.

---

## Getting Started

### 1. Requirements
- A Shopify store (or use the built-in mock data)
- Storefront API Access Token

### 2. Setup
Clone the repo and install dependencies:
```bash
git clone https://github.com/ShreyashReshu/Shopify-Store
cd Shopify-Store
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root:
```env
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_token_here
```

### 4. Run it
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the results.

## Deployment
This project is optimized for **Vercel**. Just push to GitHub and connect your environment variables in the Vercel dashboard.
