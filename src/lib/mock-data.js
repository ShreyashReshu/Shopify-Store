/**
 * Mock product data for demo/development.
 *
 * 📝 INTERVIEW NOTE:
 * The mock data follows the exact same structure as the Shopify
 * Storefront API response (edges/node pattern). This means our
 * components don't need to know whether data is real or mocked —
 * they just consume the same shape. This is a good separation
 * of concerns.
 */

export const MOCK_PRODUCTS = [
    {
        node: {
            id: "gid://shopify/Product/1",
            title: "Classic Leather Jacket",
            description:
                "Premium Italian leather jacket with a modern slim fit. Features high-quality YKK zippers, soft silk lining, and hand-stitched detailing. The perfect statement piece that transitions seamlessly from day to night. Crafted from sustainably sourced leather.",
            handle: "classic-leather-jacket",
            productType: "Outerwear",
            tags: ["leather", "jacket", "premium"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop",
                            altText: "Classic Leather Jacket",
                        },
                    },
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&h=600&fit=crop",
                            altText: "Leather Jacket Side View",
                        },
                    },
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&h=600&fit=crop",
                            altText: "Leather Jacket Detail",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "299.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/1",
                            title: "Default",
                            price: { amount: "299.00", currencyCode: "USD" },
                            compareAtPrice: { amount: "399.00", currencyCode: "USD" },
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/2",
            title: "Minimalist Watch",
            description:
                "A sleek, minimalist timepiece with a Swiss quartz movement. Features a 40mm brushed stainless steel case, scratch-resistant sapphire crystal, and a genuine leather strap. Water-resistant to 50 meters.",
            handle: "minimalist-watch",
            productType: "Accessories",
            tags: ["watch", "minimalist", "accessories"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
                            altText: "Minimalist Watch",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "189.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/2",
                            title: "Default",
                            price: { amount: "189.00", currencyCode: "USD" },
                            compareAtPrice: null,
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/3",
            title: "Canvas Sneakers",
            description:
                "Handcrafted canvas sneakers with a vulcanized rubber sole for maximum comfort and durability. Made with organic cotton canvas and natural rubber. Perfect for everyday wear with a timeless design.",
            handle: "canvas-sneakers",
            productType: "Footwear",
            tags: ["sneakers", "casual", "footwear"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=600&fit=crop",
                            altText: "Canvas Sneakers",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "79.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/3",
                            title: "Default",
                            price: { amount: "79.00", currencyCode: "USD" },
                            compareAtPrice: { amount: "99.00", currencyCode: "USD" },
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/4",
            title: "Merino Wool Sweater",
            description:
                "Ultra-soft merino wool sweater knitted in a classic ribbed pattern. Naturally temperature-regulating and moisture-wicking. Features a relaxed fit with ribbed cuffs and hem.",
            handle: "merino-wool-sweater",
            productType: "Apparel",
            tags: ["sweater", "wool", "winter"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=600&h=600&fit=crop",
                            altText: "Merino Wool Sweater",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "129.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/4",
                            title: "Default",
                            price: { amount: "129.00", currencyCode: "USD" },
                            compareAtPrice: null,
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/5",
            title: "Aviator Sunglasses",
            description:
                "Timeless aviator sunglasses with polarized lenses and a lightweight titanium frame. UV400 protection with anti-glare coating. Comes with a premium leather case.",
            handle: "aviator-sunglasses",
            productType: "Accessories",
            tags: ["sunglasses", "aviator", "accessories"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
                            altText: "Aviator Sunglasses",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "159.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/5",
                            title: "Default",
                            price: { amount: "159.00", currencyCode: "USD" },
                            compareAtPrice: { amount: "199.00", currencyCode: "USD" },
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/6",
            title: "Crossbody Bag",
            description:
                "Modern crossbody bag made from premium vegan leather. Features multiple compartments, adjustable strap, and magnetic closure. Compact yet spacious enough for all your daily essentials.",
            handle: "crossbody-bag",
            productType: "Bags",
            tags: ["bag", "crossbody", "vegan"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop",
                            altText: "Crossbody Bag",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "89.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/6",
                            title: "Default",
                            price: { amount: "89.00", currencyCode: "USD" },
                            compareAtPrice: null,
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/7",
            title: "Linen Button-Down",
            description:
                "Relaxed-fit linen shirt perfect for warm weather. Made from 100% European flax linen with mother-of-pearl buttons. Features a camp collar and chest pocket for a laid-back, sophisticated look.",
            handle: "linen-button-down",
            productType: "Apparel",
            tags: ["shirt", "linen", "summer"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
                            altText: "Linen Button-Down Shirt",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "95.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/7",
                            title: "Default",
                            price: { amount: "95.00", currencyCode: "USD" },
                            compareAtPrice: null,
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/8",
            title: "Running Shoes Pro",
            description:
                "High-performance running shoes with responsive foam midsole and breathable knit upper. Engineered for maximum energy return with a carbon fiber plate. Suitable for marathon training and daily runs.",
            handle: "running-shoes-pro",
            productType: "Footwear",
            tags: ["shoes", "running", "athletic"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
                            altText: "Running Shoes Pro",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "175.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/8",
                            title: "Default",
                            price: { amount: "175.00", currencyCode: "USD" },
                            compareAtPrice: { amount: "220.00", currencyCode: "USD" },
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
    {
        node: {
            id: "gid://shopify/Product/9",
            title: "Denim Jacket",
            description:
                "Classic denim jacket crafted from premium selvedge denim. Features a trucker-style cut with adjustable waist tabs, copper rivets, and a soft flannel lining. Gets better with age.",
            handle: "denim-jacket",
            productType: "Outerwear",
            tags: ["denim", "jacket", "casual"],
            images: {
                edges: [
                    {
                        node: {
                            url: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=600&fit=crop",
                            altText: "Denim Jacket",
                        },
                    },
                ],
            },
            priceRange: {
                minVariantPrice: { amount: "145.00", currencyCode: "USD" },
            },
            variants: {
                edges: [
                    {
                        node: {
                            id: "gid://shopify/ProductVariant/9",
                            title: "Default",
                            price: { amount: "145.00", currencyCode: "USD" },
                            compareAtPrice: null,
                            availableForSale: true,
                        },
                    },
                ],
            },
        },
    },
];

/**
 * Helper: find a mock product by handle (for the detail page)
 */
export function getMockProductByHandle(handle) {
    const found = MOCK_PRODUCTS.find((p) => p.node.handle === handle);
    return found ? found.node : null;
}

/**
 * Helper: filter mock products by search query
 */
export function searchMockProducts(query) {
    const q = query.toLowerCase();
    return MOCK_PRODUCTS.filter(
        (p) =>
            p.node.title.toLowerCase().includes(q) ||
            p.node.description.toLowerCase().includes(q) ||
            p.node.productType.toLowerCase().includes(q) ||
            p.node.tags.some((t) => t.toLowerCase().includes(q))
    );
}
