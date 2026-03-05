import { shopifyFetch } from "@/lib/shopify";
import { GET_PRODUCTS } from "@/lib/queries";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import ProductCard from "@/components/ProductCard";
import HeroSection from "@/components/HeroSection";

/**
 * 📝 INTERVIEW NOTE — Server Components & Data Fetching:
 *
 * This is an async Server Component. Key concepts:
 *
 * 1. This function runs on the SERVER at request time (SSR)
 *    or at build time (SSG with `revalidate`).
 *
 * 2. We can directly `await` data without useEffect or useState.
 *    No loading spinners needed — the HTML is sent fully rendered.
 *
 * 3. `revalidate = 60` means Next.js will cache this page for 60
 *    seconds (ISR — Incremental Static Regeneration), then re-fetch
 *    fresh data from Shopify. This gives us:
 *    - Fast page loads (cached HTML)
 *    - Fresh product data (auto-updates every 60s)
 *
 * 4. The fallback to MOCK_PRODUCTS means the store works even
 *    without a real Shopify connection — great for demos!
 */

// ISR: revalidate every 60 seconds
export const revalidate = 60;

export default async function HomePage() {
  // Fetch products from Shopify (falls back to mock data)
  const data = await shopifyFetch(GET_PRODUCTS);
  const products = data?.products?.edges || MOCK_PRODUCTS;

  return (
    <>
      {/* Hero Banner */}
      <HeroSection />

      {/* Product Catalog */}
      <section
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
        id="products"
      >
        {/* Section Header */}
        <div className="mb-12 text-center animate-fadeInUp">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Featured{" "}
            <span className="gradient-text">Products</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted">
            Handpicked essentials, fetched in real-time from the Shopify
            Storefront API using GraphQL.
          </p>
        </div>

        {/* Product Grid */}
        <div className="stagger grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(({ node }, index) => (
            <ProductCard key={node.id} product={node} index={index} />
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-lg text-muted">
              No products found. Check your Shopify API configuration.
            </p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-surface/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center animate-fadeInUp">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Lightning Fast</h3>
              <p className="text-sm text-muted">
                Server-side rendered with Next.js for instant page loads and
                great SEO performance.
              </p>
            </div>
            <div className="text-center animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 dark:bg-purple-950">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">GraphQL Powered</h3>
              <p className="text-sm text-muted">
                Precise data fetching with Shopify Storefront API — request
                only what you need.
              </p>
            </div>
            <div className="text-center animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 dark:bg-violet-950">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Secure Checkout</h3>
              <p className="text-sm text-muted">
                Shopify-hosted checkout handles payments, PCI compliance, and
                order management automatically.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
