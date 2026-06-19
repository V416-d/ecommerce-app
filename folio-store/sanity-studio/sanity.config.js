import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
  name: 'default',
  title: 'FOLIO Studio',

  // Replace with your own project ID (sanity.io/manage) — must match
  // NEXT_PUBLIC_SANITY_PROJECT_ID in the storefront's .env.local
  projectId: 'your-project-id',
  dataset: 'production',

  plugins: [deskTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
});
