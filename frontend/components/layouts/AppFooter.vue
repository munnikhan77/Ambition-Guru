<template>
  <footer class="bg-white border-t border-gray-200 relative">

    <div
      class="py-[40px] px-[120px]  grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start "
    >

      <div class="flex flex-col gap-4">

        <!-- Logo -->
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2.5 no-underline"
        >
          <!-- Inline SVG -->
          <svg
            class="w-[38px] h-[38px] shrink-0"
            viewBox="0 0 46 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="1"
              y="1"
              width="44"
              height="44"
              rx="6"
              stroke="#1a202c"
              stroke-width="2"
              fill="none"
            />

            <path
              d="M23 8 L35 13 L35 24 C35 31 28 37 23 39 C18 37 11 31 11 24 L11 13 Z"
              stroke="#1a202c"
              stroke-width="2"
              fill="none"
              stroke-linejoin="round"
            />

            <path
              d="M23 15 L23 33"
              stroke="#1a202c"
              stroke-width="1.8"
              stroke-linecap="round"
            />

            <path
              d="M23 15 C20 13 16 13.5 14 15 L14 30 C16 28.5 20 28 23 30"
              stroke="#1a202c"
              stroke-width="1.6"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <path
              d="M23 15 C26 13 30 13.5 32 15 L32 30 C30 28.5 26 28 23 30"
              stroke="#1a202c"
              stroke-width="1.6"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <span
            class="text-[13.5px] font-extrabold tracking-[0.04em] uppercase leading-[1.2] text-[#111827]"
          >
            Ambition Guru College
          </span>
        </NuxtLink>

        <!-- Description -->
        <p
          class="text-[13px] leading-[1.65] text-[#5c6a7c] max-w-[270px] m-0"
        >
          {{ siteDescription }}
        </p>

        <!-- Social -->
        <div>
          <p class="text-[13px] font-semibold text-[#1a202c] mb-2">
            Follow us on
          </p>

          <div class="flex items-center gap-2 flex-wrap">

            <NuxtLink
              v-for="item in socialMediaItems"
              :key="item.to"
              :to="item.to"
              target="_blank"
              class="flex items-center justify-center w-9 h-9 rounded-full bg-[#111827] hover:bg-[#374151] hover:-translate-y-0.5 transition-all duration-200"
              :aria-label="item.alt"
            >
              <img
                :src="item.icon"
                :alt="item.alt"
                class="w-[17px] h-[17px] object-contain brightness-0 invert"
              />
            </NuxtLink>

          </div>
        </div>
      </div>

      <!-- Right -->
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
      >

        <!-- Dynamic Nav -->
        <div
          v-for="section in footerNavItems"
          :key="section.key"
          class="flex flex-col gap-3"
        >
          <h4 class="text-[14px] font-bold text-[#1a202c] m-0">
            {{ section.title }}
          </h4>

          <ul class="list-none flex flex-col gap-2.5 p-0 m-0">

            <li
              v-for="item in section.modules"
              :key="item.label"
            >
              <NuxtLink
                :to="item.to"
                class="text-[13.5px] text-[#5c6a7c] no-underline hover:text-[#1a202c] transition-colors duration-200"
              >
                {{ item.label }}
              </NuxtLink>
            </li>

          </ul>
        </div>

        <!-- Contact -->
        <div class="flex flex-col gap-3">

          <h4 class="text-[14px] font-bold text-[#1a202c] m-0">
            Contact Us
          </h4>

          <ul class="list-none flex flex-col gap-3 p-0 m-0">

            <!-- Address -->
            <li
              v-if="contactAddress"
              class="flex items-start gap-2"
            >
              <span
                class="shrink-0 text-[#5c6a7c] flex items-center mt-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </span>

              <span
                class="text-[13px] text-[#5c6a7c] leading-[1.45]"
              >
                {{ contactAddress }}
              </span>
            </li>

            <!-- Email -->
            <li
              v-if="contactEmail"
              class="flex items-start gap-2"
            >
              <span
                class="shrink-0 text-[#5c6a7c] flex items-center mt-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </span>

              <NuxtLink
                :to="`mailto:${contactEmail}`"
                class="text-[13px] text-[#5c6a7c] leading-[1.45] no-underline hover:text-[#1a202c] transition-colors duration-200 break-all"
              >
                {{ contactEmail }}
              </NuxtLink>
            </li>

            <!-- Phone -->
            <li
              v-if="contactPhone"
              class="flex items-start gap-2"
            >
              <span
                class="shrink-0 text-[#5c6a7c] flex items-center mt-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6.29 6.29l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </span>

              <NuxtLink
                :to="`tel:${contactPhone}`"
                class="text-[13px] text-[#5c6a7c] leading-[1.45] no-underline hover:text-[#1a202c] transition-colors duration-200"
              >
                {{ contactPhone }}
              </NuxtLink>
            </li>

          </ul>
        </div>

      </div>
          <div class="">
      <div
        class=" flex flex-col sm:flex-row items-start sm:items-center justify-between flex-wrap gap-3 py-4"
      >

        <p class="text-[13px] text-[#5c6a7c] m-0">
          Copyright © {{ new Date().getFullYear() }}
          Ambition Guru. All rights Reserved
        </p>

        <div class="flex items-center gap-5 flex-wrap">

          <NuxtLink
            v-for="link in legalLinks"
            :key="link.label"
            :to="link.to"
            class="text-[13px] font-medium text-[#1a202c] no-underline hover:text-[#2374e1] transition-colors duration-200"
          >
            {{ link.label }}
          </NuxtLink>

        </div>
      </div>
    </div>
    </div>



    <!-- ── Go To Top ───────────────────────────────────── -->
    <transition
      enter-active-class="transition duration-500 ease-out"
      enter-from-class="opacity-0 translate-y-10 scale-75"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-10 scale-75"
    >
      <button
        v-if="showGoToTop"
        class="fixed bottom-6 right-5 w-10 h-10 rounded-full bg-[#2374e1] hover:bg-[#1e63c0] text-white border-none flex items-center justify-center cursor-pointer shadow-[0_4px_12px_rgba(35,116,225,0.35)] hover:-translate-y-0.5 transition-all duration-200 z-50"
        aria-label="Go to top"
        @click="goToTop"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
        >
          <path
            d="M18 15l-6-6-6 6"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </transition>

  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from "vue";
import { useWebsiteInfoStore } from "~/stores/websiteinfo";

import instagram from "~/assets/svgs/instagram.svg";
import facebook from "~/assets/svgs/facebook.svg";
import youtube from "~/assets/svgs/youtube.svg";
import tiktok from "~/assets/svgs/tiktok.svg";

const websiteInfoStore = useWebsiteInfoStore();

// ─── Static Content ─────────────────────────────────────
const siteDescription =
  "Ambition Guru is a learning platform offering courses, exam preparation, books, and resources for personal and academic growth.";

const footerNavItems = [
  {
    key: "company",
    title: "Company",
    modules: [
      { label: "About Us", to: "/about" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    key: "programs",
    title: "Company",
    modules: [
      { label: "B.SC.CSIT", to: "/programs/bsc-csit" },
      { label: "BCA", to: "/programs/bca" },
      { label: "BBA", to: "/programs/bba" },
      { label: "MBA", to: "/programs/mba" },
    ],
  },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
];

// ─── Social Media ───────────────────────────────────────
const socialInfo = computed(() => {
  const data = websiteInfoStore.socialInfo as any;

  if (!data || Object.keys(data).length === 0) return [];

  const items: any[] = [];

  if (data.instagram) {
    items.push({
      icon: instagram,
      alt: "Instagram",
      to: data.instagram,
    });
  }

  if (data.tiktok) {
    items.push({
      icon: tiktok,
      alt: "TikTok",
      to: data.tiktok,
    });
  }

  if (data.facebook) {
    items.push({
      icon: facebook,
      alt: "Facebook",
      to: data.facebook,
    });
  }

  if (data.youtube) {
    items.push({
      icon: youtube,
      alt: "YouTube",
      to: data.youtube,
    });
  }

  return items;
});

const defaultSocials = [
  {
    icon: instagram,
    alt: "Instagram",
    to: "https://www.instagram.com",
  },
  {
    icon: tiktok,
    alt: "TikTok",
    to: "https://www.tiktok.com",
  },
  {
    icon: facebook,
    alt: "Facebook",
    to: "https://www.facebook.com",
  },
  {
    icon: youtube,
    alt: "YouTube",
    to: "https://www.youtube.com",
  },
];

const socialMediaItems = computed(() =>
  socialInfo.value.length > 0
    ? socialInfo.value
    : defaultSocials
);

// ─── Contact Info ───────────────────────────────────────
const contactAddress = computed(() => {
  const data = websiteInfoStore.contactInfo as any;
  return data?.address || "Ambition Building, Durbar Marg Kathmandu";
});

const contactEmail = computed(() => {
  const data = websiteInfoStore.contactInfo as any;
  return data?.email || "info@ambitiongurucollege.edu.np";
});

const contactPhone = computed(() => {
  const data = websiteInfoStore.contactInfo as any;

  if (data?.contact_numbers?.length > 0) {
    return data.contact_numbers[0];
  }

  return "01-5970295";
});

// ─── Go To Top ──────────────────────────────────────────
const showGoToTop = ref(false);

const goToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const handleScroll = () => {
  const scrollTop = window.scrollY;

  const docHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  showGoToTop.value =
    docHeight > 0 &&
    (scrollTop / docHeight) * 100 >= 35;
};

onMounted(async () => {
  window.addEventListener("scroll", handleScroll);

  await websiteInfoStore.getContactInfo();
  await websiteInfoStore.getSocialInfo();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>