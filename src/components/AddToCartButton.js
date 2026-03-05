"use client";

import { useState } from "react";

/**
 * 📝 INTERVIEW NOTE — Checkout Flow (Headless Commerce):
 *
 * In headless Shopify, checkout works like this:
 * 1. User clicks "Buy Now"
 * 2. We call Shopify's `checkoutCreate` GraphQL mutation
 * 3. Shopify returns a `webUrl` — a hosted checkout page
 * 4. We redirect the user to that URL
 *
 * This is different from building your own checkout because:
 * - Shopify handles PCI compliance (credit card security)
 * - All payment gateways configured in Shopify Admin work automatically
 * - Order management stays in Shopify
 *
 * For the demo, we show the flow without actually calling the API.
 */
export default function AddToCartButton({ variantId, price }) {
    const [loading, setLoading] = useState(false);
    const [added, setAdded] = useState(false);

    const handleCheckout = async () => {
        setLoading(true);

        try {
            // In production, this would call the Shopify API:
            // const data = await shopifyFetch(CREATE_CHECKOUT, { variantId });
            // const checkoutUrl = data.checkoutCreate.checkout.webUrl;
            // window.location.href = checkoutUrl;

            // Demo: simulate checkout creation
            await new Promise((resolve) => setTimeout(resolve, 1500));
            setAdded(true);

            // Reset after 3 seconds
            setTimeout(() => setAdded(false), 3000);
        } catch (error) {
            console.error("Checkout error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-3">
            {/* Buy Now Button */}
            <button
                onClick={handleCheckout}
                disabled={loading || added}
                className="btn-primary w-full py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                id="buy-now-btn"
            >
                {loading ? (
                    <>
                        <svg
                            className="animate-spin h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                        </svg>
                        Creating Checkout...
                    </>
                ) : added ? (
                    <>
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Added to Checkout!
                    </>
                ) : (
                    <>
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                        Buy Now — ${parseFloat(price?.amount || 0).toFixed(2)}
                    </>
                )}
            </button>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 text-xs text-muted mt-1">
                <span className="flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    Secure Checkout
                </span>
                <span className="flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    Shopify Protected
                </span>
            </div>
        </div>
    );
}
