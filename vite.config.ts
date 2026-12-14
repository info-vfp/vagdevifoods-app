import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: "/",
  // Only VITE_-prefixed variables reach the browser bundle (the EmailJS settings). Anything
  // else in .env stays on the machine that builds the site.
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  },
  build: {
    // Routes are pre-rendered, so the browser gets markup before the bundle parses.
    // Raising the warning limit just avoids noise on an already-known single chunk.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      onwarn(warning, warn) {
        // React Router marks its modules "use client" for React Server Components, which this
        // site does not use; Rollup warns that it ignores the directive. Nothing to act on.
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return;
        warn(warning);
      },
    },
  },
});
