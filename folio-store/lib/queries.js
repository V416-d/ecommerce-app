import { client, sanityConfigured, urlFor } from './client';
import mockProducts from '../data/products';

const PRODUCTS_QUERY = `*[_type == "product"]{
  _id,
  name,
  "slug": slug.current,
  sku,
  price,
  details,
  image
}`;

const PRODUCT_BY_SLUG_QUERY = `*[_type == "product" && slug.current == $slug][0]{
  _id,
  name,
  "slug": slug.current,
  sku,
  price,
  details,
  image
}`;

// Normalizes a Sanity product doc to use a plain image URL string,
// matching the shape of the mock data.
function normalize(doc) {
  if (!doc) return null;
  const img = urlFor(doc.image);
  return {
    ...doc,
    image: img ? img.width(900).height(900).url() : null,
  };
}

export async function getAllProducts() {
  if (!sanityConfigured) {
    return mockProducts;
  }
  const docs = await client.fetch(PRODUCTS_QUERY);
  return docs.map(normalize);
}

export async function getProductBySlug(slug) {
  if (!sanityConfigured) {
    return mockProducts.find((p) => p.slug === slug) || null;
  }
  const doc = await client.fetch(PRODUCT_BY_SLUG_QUERY, { slug });
  return normalize(doc);
}
