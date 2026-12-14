import { defineConfig } from 'vitest/config';

// Unit tests for the logic the pages are built from: Markdown parsing, image size hints,
// the route registry and structured data. The built HTML itself is checked by
// scripts/check-seo.mjs after `npm run build`.
export default defineConfig({
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
    environment: 'node',
  },
});
