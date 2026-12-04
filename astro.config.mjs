import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// If deploying to https://<username>.github.io, leave base unset (or '/').
// If deploying to https://<username>.github.io/<repo-name>, uncomment and set base: '/<repo-name>'
export default defineConfig({
  site: 'https://AnkitBhatt.github.io',
  output: 'static',
  integrations: [tailwind()],
});
