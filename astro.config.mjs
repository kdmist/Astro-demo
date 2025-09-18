import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
import vue from "@astrojs/vue";

// https://astro.build/config
const isDev = process.env.NODE_ENV !== 'production';

export default defineConfig({
  site: isDev ? undefined : 'https://VictorMerino.github.io',
  base: isDev ? '/' : '/astro-demo',
  integrations: [react(), tailwind(), vue()]
});
