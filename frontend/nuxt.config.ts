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
          rel: "icon",
          type: "image/x-icon",
          href: "/favicon.ico",
        },
      ],

      meta: [
        {
          hid: "og:title",
          property: "og:title",
          content: "Ambition Guru College - Where every Ambition finds its Path",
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
          content: "https://ag-college.sociair.xyz/thumbnail.png",
          // content: "http://127.0.0.1:3000/thumbnail.png",

        },
        {
          hid: "og:url",
          property: "og:url",
          content: "https://ag-college.sociair.xyz",
        },
        {
          hid: "twitter:card",
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          hid: "twitter:title",
          name: "twitter:title",
          content: "Ambition Guru College - Where every Ambition finds its Path",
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
          content: "https://ag-college.sociair.xyz/thumbnail.png",
        },
      ],
      script: [
        //   {
        //   src: "https://rybbit.sociair.xyz/api/script.js",
        //   "data-site-id": "3",
        //   defer: true,
        // },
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
      API_URL:
        process.env.NUXT_PUBLIC_API_BASE_URL ||
        "https://ag-college.sociair.xyz/api",
      // script: [{
      //   src: "https://chat-website.sociair.io/profile/inject.js?host=https://onewindow.sociair.io",
      //   "data-domain": "30"
      // }],
    },
  },
});