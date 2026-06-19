import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
);

export const client = sanityConfigured
  ? createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
      apiVersion: '2023-01-01',
      token: process.env.SANITY_API_TOKEN,
      useCdn: true,
    })
  : null;

const builder = sanityConfigured ? imageUrlBuilder(client) : null;

export const urlFor = (source) => {
  if (!sanityConfigured || !source) return null;
  return builder.image(source);
};
