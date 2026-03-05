import Image from "next/image";
import Link from "next/link";

/**
 * 📝 INTERVIEW NOTE — Reusable Components:
 * This ProductCard receives a product node and renders it consistently
 * everywhere (homepage, search results). Following DRY principle
 * (Don't Repeat Yourself) and component-based architecture.
 *
 * The `priority` prop on `next/image` tells the browser to preload
 * the image — useful for above-the-fold content (LCP optimization).
 */
export default function ProductCard({ product, index = 0 }) {
    const imageUrl = product.images.edges[0]?.node.url;
    const imageAlt =
        product.images.edges[0]?.node.altText || product.title;
    const price = product.variants.edges[0]?.node.price;
    const compareAtPrice = product.variants.edges[0]?.node.compareAtPrice;

    const hasDiscount =
        compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount);

    const discountPercent = hasDiscount
        ? Math.round(
            ((parseFloat(compareAtPrice.amount) - parseFloat(price.amount)) /
                parseFloat(compareAtPrice.amount)) *
            100
        )
        : 0;

    return (
        <Link
            href={`/product/${product.handle}`}
            className="product-card block animate-fadeInUp"
            style={{ animationDelay: `${index * 0.07}s` }}
            id={`product-card-${product.handle}`}
        >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-surface">
                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt={imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="product-image object-cover"
                        priority={index < 3}
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-surface">
                        <svg
                            width="48"
                            height="48"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            className="text-muted"
                        >
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <path d="M21 15l-5-5L5 21" />
                        </svg>
                    </div>
                )}

                {/* Sale Badge */}
                {hasDiscount && (
                    <div className="absolute top-3 left-3 sale-badge">
                        -{discountPercent}% OFF
                    </div>
                )}

                {/* Quick View Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 hover:bg-black/10 hover:opacity-100">
                    <span className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-lg transform translate-y-2 transition-transform">
                        View Details →
                    </span>
                </div>
            </div>

            {/* Product Info */}
            <div className="p-5">
                {/* Product Type Tag */}
                {product.productType && (
                    <span className="mb-2 inline-block text-xs font-medium uppercase tracking-wider text-primary">
                        {product.productType}
                    </span>
                )}

                <h3 className="mb-2 text-base font-semibold leading-snug text-foreground">
                    {product.title}
                </h3>

                <div className="flex items-center gap-2">
                    <span className="price-current">
                        ${parseFloat(price.amount).toFixed(2)}
                    </span>
                    {hasDiscount && (
                        <span className="price-compare">
                            ${parseFloat(compareAtPrice.amount).toFixed(2)}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
