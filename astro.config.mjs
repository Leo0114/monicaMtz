// @ts-check
import { defineConfig, envField } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

import netlify from "@astrojs/netlify";

import sitemap from "@astrojs/sitemap";

import robotsTxt from "astro-robots-txt";

import icon from "astro-icon";

export default defineConfig({
  site: "https://www.monymtz.com/",
  output: "server",
  adapter: netlify({
    imageCDN: false,
  }),

  integrations: [
    react(),
    icon(),
    robotsTxt(),
    sitemap({
      filter: (page) => !page.includes("/api/"),
    }),
  ],

  // Variables validadas al arrancar: si falta alguna, Astro falla temprano
  // en lugar de descubrirlo cuando alguien intenta enviar el formulario.
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret" }),
      CONTACT_TO_EMAIL: envField.string({ context: "server", access: "secret" }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
