// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
  typescript: {
    typeCheck: true,
    strict: true,
  },
  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/ui",
    "@nuxt/icon",
    "@nuxt/devtools",
    "@pinia/nuxt",
    "@vueuse/motion/nuxt",
  ],
  app: {
    head: {
      title: "Sociair - Your one window for Business Solutions",
      htmlAttrs: {
        lang: "en",
      },
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      meta: [
        {
          hid: "og:title",
          property: "og:title",
          content: "Sociair - Your one window for Business Solutions",
        },
        {
          hid: "og:description",
          property: "og:description",
          content:
            "Comprehensive business solutions for all your needs. Accelerate your revenue and transform your business with our innovative tools.",
        },
        {
          hid: "og:image",
          property: "og:image",
          content: "https://sociair.com/thumbnail.png",
        },
        {
          hid: "og:url",
          property: "og:url",
          content: "https://sociair.com",
        },
        {
          hid: "twitter:card",
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          hid: "twitter:title",
          name: "twitter:title",
          content: "Sociair - Your one window for Business Solutions",
        },
        {
          hid: "twitter:description",
          name: "twitter:description",
          content:
            "Comprehensive business solutions for all your needs. Accelerate your revenue and transform your business with our innovative tools.",
        },
        {
          hid: "twitter:image",
          name: "twitter:image",
          content: "https://sociair.com/sociair-thumbnail.jpg",
        },
      ],
      script: [
        {
          src: "https://rybbit.sociair.xyz/api/script.js",
          "data-site-id": "3",
          defer: true,
        },
        {
          src: "https://www.google.com/recaptcha/api.js",
          async: true,
          defer: true,
        },
        {
          src: "https://chat-website.sociair.io/profile/inject.js?host=https://qa.sociair.io",
          "data-domain": "47",
          defer: true,
        },
        {
          src: "https://accounts.google.com/gsi/client",
          async: true,
          defer: true,
        },
      ],
    },
  },
  devServer: {
    host: "127.0.0.1",
    port: 3000,
  },
  runtimeConfig: {
    public: {
      API_URL:
        process.env.NUXT_PUBLIC_API_BASE_URL ||
        "https://new-central-api.sociair.com/api",
      script: [{
        src: "https://chat-website.sociair.io/profile/inject.js?host=https://onewindow.sociair.io",
        "data-domain": "30"
      }],
    },
  },
});
