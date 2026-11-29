import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tool.codekit.uk',
  vite: {
    plugins: [tailwindcss()],
  },
});
