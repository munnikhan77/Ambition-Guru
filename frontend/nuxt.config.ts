// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || "http://127.0.0.1:3000";

const siteImage =
  process.env.NUXT_PUBLIC_SITE_IMAGE || `${siteUrl}/thumbnail.png`;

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
      title: "Ambition Guru College - Where every Ambition finds its Path",

      htmlAttrs: {
        lang: "en",
      },

      link: [
        {
          key: "favicon",
          rel: "icon",
          type: "image/x-icon",
          href: "/favicon.ico",
        },
      ],

      meta: [
        {
          hid: "og:title",
          property: "og:title",
          content:
            "Ambition Guru College - Where every Ambition finds its Path",
        },
        {
          hid: "og:description",
          property: "og:description",
          content:
            "Ambition Guru College offers B.Sc.CSIT, BCA, BBA and MBA programs with a learn and earn approach, industry exposure, and real-world skills.",
        },
        {
          hid: "og:image",
          property: "og:image",
          content: siteImage,
        },
        {
          hid: "og:url",
          property: "og:url",
          content: siteUrl,
        },
        {
          hid: "twitter:card",
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          hid: "twitter:title",
          name: "twitter:title",
          content:
            "Ambition Guru College - Where every Ambition finds its Path",
        },
        {
          hid: "twitter:description",
          name: "twitter:description",
          content:
            "Study B.Sc.CSIT, BCA, BBA and MBA with practical learning, internships, and career support.",
        },
        {
          hid: "twitter:image",
          name: "twitter:image",
          content: siteImage,
        },
      ],

      script: [
        {
          src: "https://www.google.com/recaptcha/api.js",
          async: true,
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
      API_URL: process.env.NUXT_PUBLIC_API_URL,
      SITE_URL: process.env.NUXT_PUBLIC_SITE_URL,
      SITE_IMAGE: process.env.NUXT_PUBLIC_SITE_IMAGE,
      MEDIA_HOSTS: process.env.NUXT_PUBLIC_MEDIA_HOSTS || "",
    },
  },
});
