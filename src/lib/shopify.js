import { GraphQLClient } from "graphql-request";

const storeDomain =
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "";
const storefrontToken =
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

const endpoint = storeDomain
    ? `https://${storeDomain}/api/2024-01/graphql.json`
    : "";

export const shopifyClient = endpoint
    ? new GraphQLClient(endpoint, {
        headers: {
            "X-Shopify-Storefront-Access-Token": storefrontToken,
        },
    })
    : null;

/**
 * Makes a request to the Shopify Storefront API.
 * Falls back to mock data if the client is not configured or request fails.
 *
 * 📝 INTERVIEW NOTE:
 * This pattern is called "graceful degradation" — the app works
 * with mock data when the API isn't available, which is great for
 * local development and demos.
 */
export async function shopifyFetch(query, variables = {}) {
    if (!shopifyClient) {
        console.warn(
            "⚠️ Shopify client not configured. Using mock data.\n" +
            "   Set NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and\n" +
            "   NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN in .env.local"
        );
        return null;
    }

    try {
        const data = await shopifyClient.request(query, variables);
        return data;
    } catch (error) {
        console.error("Shopify API Error:", error.message);
        return null;
    }
}
