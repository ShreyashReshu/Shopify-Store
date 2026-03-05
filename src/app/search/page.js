import { shopifyFetch } from "@/lib/shopify";
import { SEARCH_PRODUCTS } from "@/lib/queries";
import { searchMockProducts } from "@/lib/mock-data";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

/**
 * 📝 INTERVIEW NOTE — Search with Server Components:
 *
 * This search page uses `searchParams` (URL query parameters)
 * to get the search query. Because this is a Server Component:
 *
 * 1. The search query comes from the URL (e.g., /search?q=jacket)
 * 2. Data is fetched on the server using the Shopify API
 * 3. HTML is rendered on the server and sent to the client
 * 4. No client-side JavaScript needed for the search results!
 *
 * The SearchBar component (client-side) handles the input
 * and navigates to this page with the query in the URL.
 * This is the "URL as state" pattern — very common in Next.js.
 */
export async function generateMetadata({ searchParams }) {
    const { q } = await searchParams;
    return {
        title: q
            ? `Search: "${q}" — LUXEstore`
            : "Search Products — LUXEstore",
        description: `Search results for "${q || ""}" in our product catalog.`,
    };
}

export default async function SearchPage({ searchParams }) {
    const { q: query } = await searchParams;

    let products = [];

    if (query) {
        // Try Shopify API first, fall back to mock data
        const data = await shopifyFetch(SEARCH_PRODUCTS, { query });
        if (data?.products?.edges) {
            products = data.products.edges;
        } else {
            products = searchMockProducts(query);
        }
    }

    return (
        <div className="pt-28 pb-16">
            <div className="mx-auto max-w-7xl px-6">
                {/* Search Header */}
                <div className="mb-12 animate-fadeInUp">
                    <Link
                        href="/"
                        className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
                    >
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                        </svg>
                        Back to Shop
                    </Link>

                    <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                        {query ? (
                            <>
                                Results for{" "}
                                <span className="gradient-text">&ldquo;{query}&rdquo;</span>
                            </>
                        ) : (
                            "Search Products"
                        )}
                    </h1>

                    <p className="mt-3 text-muted">
                        {products.length > 0
                            ? `Found ${products.length} product${products.length !== 1 ? "s" : ""}`
                            : query
                                ? "No products matched your search."
                                : "Enter a search term to find products."}
                    </p>
                </div>

                {/* Results Grid */}
                {products.length > 0 ? (
                    <div className="stagger grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map(({ node }, index) => (
                            <ProductCard key={node.id} product={node} index={index} />
                        ))}
                    </div>
                ) : query ? (
                    <div className="py-24 text-center animate-fadeInUp">
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-surface">
                            <svg
                                width="40"
                                height="40"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                className="text-muted"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </div>
                        <h3 className="mb-2 text-xl font-semibold">No results found</h3>
                        <p className="mx-auto max-w-md text-muted">
                            Try searching for &ldquo;jacket&rdquo;, &ldquo;shoes&rdquo;,
                            or &ldquo;accessories&rdquo; to see demo results.
                        </p>
                        <Link href="/" className="btn-primary mt-6 inline-flex">
                            Browse All Products
                        </Link>
                    </div>
                ) : (
                    <div className="py-24 text-center animate-fadeInUp">
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-surface">
                            <svg
                                width="40"
                                height="40"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                className="text-muted"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </div>
                        <h3 className="mb-2 text-xl font-semibold">
                            Search our catalog
                        </h3>
                        <p className="mx-auto max-w-md text-muted">
                            Use the search bar above to find products. Try
                            &ldquo;leather&rdquo;, &ldquo;sneakers&rdquo;, or
                            &ldquo;watch&rdquo;.
                        </p>
                    </div>
                )}

                {/* Popular Searches */}
                {!query && (
                    <div className="mt-12 animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
                        <h3 className="mb-4 text-lg font-semibold">Popular Searches</h3>
                        <div className="flex flex-wrap gap-3">
                            {[
                                "Leather",
                                "Sneakers",
                                "Watch",
                                "Sunglasses",
                                "Jacket",
                                "Bag",
                                "Summer",
                                "Premium",
                            ].map((term) => (
                                <Link
                                    key={term}
                                    href={`/search?q=${encodeURIComponent(term)}`}
                                    className="rounded-full bg-surface px-5 py-2.5 text-sm font-medium text-foreground hover:bg-indigo-50 dark:hover:bg-indigo-950 hover:text-primary transition-all"
                                >
                                    {term}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
