// Server-only: product reads with 'use cache'. Never import from a Client Component.
import { ShopifyProduct } from "./types";
import { storefrontFetch } from "./shopify";

const PRODUCT_FRAGMENT = `
  id
  handle
  title
  description
  descriptionHtml
  featuredImage {
    url
    altText
    width
    height
  }
  images(first: 10) {
    edges {
      node {
        url
        altText
        width
        height
      }
    }
  }
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
  variants(first: 100) {
    edges {
      node {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
        selectedOptions {
          name
          value
        }
      }
    }
  }
  options {
    id
    name
    values
  }
`;

export async function getProducts(first = 24): Promise<ShopifyProduct[]> {
  "use cache";
  try {
    const data = await storefrontFetch<{
      products: { edges: { node: ShopifyProduct }[] };
    }>(
      `query GetProducts($first: Int!) {
        products(first: $first, sortKey: CREATED_AT, reverse: true) {
          edges {
            node { ${PRODUCT_FRAGMENT} }
          }
        }
      }`,
      { first }
    );
    return data.products.edges.map((e) => e.node);
  } catch {
    return [];
  }
}

export async function getProductByHandle(
  handle: string
): Promise<ShopifyProduct | null> {
  "use cache";
  try {
    const data = await storefrontFetch<{
      product: ShopifyProduct | null;
    }>(
      `query GetProductByHandle($handle: String!) {
        product(handle: $handle) {
          ${PRODUCT_FRAGMENT}
        }
      }`,
      { handle }
    );
    return data.product;
  } catch {
    return null;
  }
}
