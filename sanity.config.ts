import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { dataset, projectId } from './sanity/env';
import { structure } from './sanity/structure';
import promoBanner from './sanity/schemas/promoBanner';
import flexiblePage from './sanity/schemas/flexiblePage';
import homeSeo from './sanity/schemas/homeSeo';
import review from './sanity/schemas/review';

export default defineConfig({
  name: 'default',
  title: 'The Light House Studio',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure,
    }),
    visionTool(),
  ],
  schema: {
    types: [promoBanner, flexiblePage, homeSeo, review],
  },
});
