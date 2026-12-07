import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        services: 'services.html',
        about: 'about.html',
        whyUs: 'why-us.html',
        pricing: 'pricing.html',
        contact: 'contact.html',
      },
    },
  },
});
