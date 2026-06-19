# FOLIO — Full Stack Ecommerce (Next.js + Sanity + Stripe)

A full-stack ecommerce storefront, built the same way as the classic
"Next.js + Sanity + Stripe" tutorial format: a Next.js frontend, a Sanity
Studio for managing products, and Stripe Checkout for payments.

It runs **out of the box** with sample products (no setup needed) so you
can see it working immediately. Connect your own Sanity + Stripe accounts
whenever you're ready to manage real products and take real payments.

## What's included

```
folio-store/
├── components/        Navbar, Cart, ProductCard, HeroBanner, Layout, etc.
├── context/            StateContext.js — global cart state (Context API)
├── lib/                Sanity client + GROQ queries (with mock-data fallback)
├── data/products.js    Sample catalog used until Sanity is connected
├── pages/
│   ├── index.js            Homepage (product grid)
│   ├── product/[slug].js   Product detail page
│   ├── success.js          Post-checkout confirmation
│   └── api/checkout.js     Creates a Stripe Checkout Session
├── styles/globals.css  All styling
└── sanity-studio/      A separate Sanity Studio project for managing products
```

## 1. Run the storefront

```bash
cd folio-store
npm install
npm run dev
```

Open http://localhost:3000 — you'll see the catalog populated with sample
products, and a banner at the top letting you know it's using sample data.

## 2. Connect Sanity (your product database)

1. Create a free account at https://sanity.io and create a new project.
2. Copy `.env.local.example` to `.env.local` and fill in:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your-token   # only needed if you query drafts/private data
   ```
3. Run the Studio so you can add products through a real CMS UI:
   ```bash
   cd sanity-studio
   npm install
   # set the same projectId in sanity.config.js
   npm run dev
   ```
   This opens a Studio at http://localhost:3333 where you can create
   `product` entries (name, slug, SKU, price, image, details).
4. Restart the storefront — it will now automatically pull from Sanity
   instead of the sample data (this switch is automatic, based on whether
   `NEXT_PUBLIC_SANITY_PROJECT_ID` is set).

## 3. Connect Stripe (real payments)

1. Create a free account at https://dashboard.stripe.com/register.
2. Grab your **test mode** keys from https://dashboard.stripe.com/test/apikeys.
3. Add to `.env.local`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```
4. Restart the dev server. Adding items to the bag and clicking
   **"Pay with Stripe"** will now redirect to a real Stripe Checkout page.
   Use Stripe's test card `4242 4242 4242 4242` with any future expiry/CVC.

## 4. Deploy

- **Storefront**: deploy to Vercel (`vercel deploy`) — add the same env vars
  in the Vercel dashboard, and update `NEXT_PUBLIC_BASE_URL` to your live URL.
- **Studio**: `cd sanity-studio && npm run deploy` to host it free on Sanity.

## Notes

- Cart state persists to `localStorage`, so it survives a page refresh.
- Until Stripe is configured, "Pay with Stripe" shows a friendly message
  instead of failing silently.
- All design (the "FOLIO" object-catalog look) is original — built fresh
  for this project rather than copied from any source.
