import { shopifyFetch } from "@/lib/shopify";
import { GET_PRODUCT_BY_HANDLE } from "@/lib/queries";
import { getMockProductByHandle } from "@/lib/mock-data";
import ProductImageGallery from "@/components/ProductImageGallery";
import AddToCartButton from "@/components/AddToCartButton";
import Link from "next/link";
import { notFound } from "next/navigation";

/**
 * 📝 INTERVIEW NOTE — Dynamic Routes:
 *
 * This file is at `app/product/[handle]/page.js`.
 * The `[handle]` folder name creates a dynamic route segment.
 *
 * When a user visits `/product/classic-leather-jacket`:
 * - Next.js passes `{ params: { handle: "classic-leather-jacket" } }`
 * - We use that handle to query Shopify's API
 * - The page is server-rendered with the product data
 *
 * `generateMetadata()` runs on the server to create dynamic
 * SEO tags based on the product data — critical for e-commerce.
 */

// Dynamic SEO metadata for each product page
export async function generateMetadata({ params }) {
    const { handle } = await params;
    const data = await shopifyFetch(GET_PRODUCT_BY_HANDLE, { handle });
    const product = data?.product || getMockProductByHandle(handle);

    if (!product) {
        return { title: "Product Not Found" };
    }

    return {
        title: `${product.title} — LUXEstore`,
        description: product.description?.slice(0, 160),
        openGraph: {
            title: product.title,
            description: product.description?.slice(0, 160),
            images: product.images.edges[0]?.node.url
                ? [{ url: product.images.edges[0].node.url }]
                : [],
        },
    };
}

export default async function ProductPage({ params }) {
    const { handle } = await params;

    // Fetch product from Shopify or fall back to mock data
    const data = await shopifyFetch(GET_PRODUCT_BY_HANDLE, { handle });
    const product = data?.product || getMockProductByHandle(handle);

    if (!product) {
        notFound();
    }

    const variant = product.variants.edges[0]?.node;
    const compareAtPrice = variant?.compareAtPrice;
    const hasDiscount =
        compareAtPrice &&
        parseFloat(compareAtPrice.amount) > parseFloat(variant.price.amount);
    const discountPercent = hasDiscount
        ? Math.round(
            ((parseFloat(compareAtPrice.amount) -
                parseFloat(variant.price.amount)) /
                parseFloat(compareAtPrice.amount)) *
            100
        )
        : 0;

    return (
        <div className="pt-24 pb-16">
            {/* Breadcrumbs */}
            <div className="mx-auto max-w-7xl px-6 py-4">
                <nav className="flex items-center gap-2 text-sm text-muted animate-fadeIn">
                    <Link href="/" className="hover:text-primary transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/#products" className="hover:text-primary transition-colors">
                        Products
                    </Link>
                    <span>/</span>
                    <span className="text-foreground font-medium">{product.title}</span>
                </nav>
            </div>

            {/* Product Layout */}
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-16">
                    {/* Left: Image Gallery */}
                    <div className="animate-fadeInUp">
                        <ProductImageGallery
                            images={product.images.edges}
                            title={product.title}
                        />
                    </div>

                    {/* Right: Product Info */}
                    <div className="animate-fadeInUp" style={{ animationDelay: "0.15s" }}>
                        {/* Product Type */}
                        {product.productType && (
                            <span className="mb-3 inline-block rounded-full bg-indigo-50 dark:bg-indigo-950 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                                {product.productType}
                            </span>
                        )}

                        {/* Title */}
                        <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                            {product.title}
                        </h1>

                        {/* Price */}
                        <div className="mb-6 flex items-center gap-3">
                            <span className="text-3xl font-bold text-foreground">
                                ${parseFloat(variant?.price.amount || 0).toFixed(2)}
                            </span>
                            {hasDiscount && (
                                <>
                                    <span className="text-xl text-muted line-through">
                                        ${parseFloat(compareAtPrice.amount).toFixed(2)}
                                    </span>
                                    <span className="sale-badge">-{discountPercent}% OFF</span>
                                </>
                            )}
                        </div>

                        {/* Description */}
                        <p className="mb-8 leading-relaxed text-muted text-base">
                            {product.description}
                        </p>

                        {/* Tags */}
                        {product.tags && product.tags.length > 0 && (
                            <div className="mb-8 flex flex-wrap gap-2">
                                {product.tags.map((tag) => (
                                    <Link
                                        key={tag}
                                        href={`/search?q=${encodeURIComponent(tag)}`}
                                        className="rounded-lg bg-surface px-3 py-1.5 text-xs font-medium text-muted hover:text-primary hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors"
                                    >
                                        #{tag}
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Divider */}
                        <div className="mb-8 border-t border-border" />

                        {/* Add to Cart / Buy Now */}
                        <AddToCartButton variantId={variant?.id} price={variant?.price} />

                        {/* Product Features */}
                        <div className="mt-10 grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 rounded-xl bg-surface p-4">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="1" y="3" width="15" height="13" />
                                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                                    <circle cx="5.5" cy="18.5" r="2.5" />
                                    <circle cx="18.5" cy="18.5" r="2.5" />
                                </svg>
                                <div>
                                    <div className="text-sm font-semibold">Free Shipping</div>
                                    <div className="text-xs text-muted">On orders $50+</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-xl bg-surface p-4">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="23 4 23 10 17 10" />
                                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                                </svg>
                                <div>
                                    <div className="text-sm font-semibold">Easy Returns</div>
                                    <div className="text-xs text-muted">30-day returns</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
