import { defineConfig } from 'vite';
import analog from '@analogjs/platform';

// https://analogjs.org/docs/features/deployment/overview
export default defineConfig(() => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    analog({
      ssr: true,
      // Static HTML for SEO
      // public/sitemap.xml is maintained by hand
      prerender: {
        routes: ['/'],
      },
    }),
  ],
}));
