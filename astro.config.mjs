import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thecheeseandwineco.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
