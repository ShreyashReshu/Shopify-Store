import { GraphQLClient } from "graphql-request";

const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "YOUR_STORE.myshopify.com";
const endpoint = `https://${storeDomain}/api/2024-01/graphql.json`;
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "YOUR_STOREFRONT_TOKEN";

export const shopifyClient = new GraphQLClient(endpoint, {
  headers: {
    "X-Shopify-Storefront-Access-Token": token,
  },
});
