import { gql } from "graphql-request";

export const GET_PRODUCTS = gql`
{
  products(first: 12) {
    edges {
      node {
        id
        title
        description
        handle
        images(first: 1) {
          edges {
            node {
              url
            }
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

export const GET_PRODUCT_BY_HANDLE = gql`
query getProductByHandle($handle: String!) {
  product(handle: $handle) {
    id
    title
    description
    handle
    images(first: 5) {
      edges {
        node {
          url
        }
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
        }
      }
    }
  }
}
`;

export const SEARCH_PRODUCTS = gql`
query searchProducts($query: String!) {
  products(first: 10, query: $query) {
    edges {
      node {
        id
        title
        handle
        images(first: 1) {
          edges {
            node {
              url
            }
          }
        }
        variants(first: 1) {
          edges {
            node {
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

export const CREATE_CHECKOUT = gql`
mutation checkoutCreate($variantId: ID!) {
  checkoutCreate(input: {
    lineItems: [{variantId: $variantId, quantity: 1}]
  }) {
    checkout {
      webUrl
    }
  }
}
`;
