import { gql } from "graphql-request";

/**
 * 📝 INTERVIEW NOTES — GraphQL Queries:
 *
 * Shopify Storefront API uses a "connection" pattern (edges/node)
 * which is based on the Relay specification. This allows for:
 * - Cursor-based pagination (more efficient than offset)
 * - Consistent data structure across all resources
 *
 * Key concepts:
 * - `edges` = array of connections
 * - `node` = the actual data object
 * - `first: N` = pagination limit
 * - `handle` = URL-friendly slug (like "classic-leather-jacket")
 */

// Fetch all products for the homepage catalog
export const GET_PRODUCTS = gql`
  {
    products(first: 12) {
      edges {
        node {
          id
          title
          description
          handle
          productType
          tags
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                compareAtPrice {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

// Fetch a single product by its URL handle (for product detail page)
export const GET_PRODUCT_BY_HANDLE = gql`
  query getProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      description
      handle
      productType
      tags
      images(first: 5) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
            availableForSale
          }
        }
      }
    }
  }
`;

// Search products by keyword
export const SEARCH_PRODUCTS = gql`
  query searchProducts($query: String!) {
    products(first: 10, query: $query) {
      edges {
        node {
          id
          title
          handle
          description
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

/**
 * 📝 INTERVIEW NOTE — Checkout Mutation:
 *
 * This is a GraphQL "mutation" (write operation, not a read).
 * It creates a Shopify checkout session and returns a `webUrl`
 * that redirects the user to Shopify's hosted, PCI-compliant
 * checkout page. This is the recommended approach because:
 * - No need to handle payment info yourself
 * - Shopify handles PCI compliance
 * - Supports all Shopify payment gateways
 */
export const CREATE_CHECKOUT = gql`
  mutation checkoutCreate($variantId: ID!) {
    checkoutCreate(
      input: { lineItems: [{ variantId: $variantId, quantity: 1 }] }
    ) {
      checkout {
        webUrl
      }
      checkoutUserErrors {
        message
        field
      }
    }
  }
`;
