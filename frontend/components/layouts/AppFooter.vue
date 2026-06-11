<template>
  <footer class="bg-white border-t border-gray-200 relative">

    <div
      class="pt-[40px] px-6 sm:px-10 md:px-16 lg:px-[120px] grid grid-cols-1 md:grid-cols-[1fr_2fr] items-start"
    >

      <div class="flex flex-col gap-4">

        <!-- Logo -->
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2.5 no-underline"
        >
          <img
            src="assets/svgs/AG College Logo.png"
            alt="Ambition Guru College"
            class="w-[275px] h-[38px] object-contain brightness-0 shrink-0"
            loading="lazy"
          />

          <!-- <span
            class="text-[18px] font-bold tracking-[0.04em] uppercase leading-[1.2] text-[#292B3A]"
          >
            Ambition Guru College
          </span> -->
        </NuxtLink>

        <!-- Description -->
        <p
          class="text-[18px]  leading-[1.65] text-[#646884] max-w-[376px] m-0"
        >
          {{ siteDescription }}
        </p>

        <!-- Social -->
        <div class="mt-6">
          <p class="text-[18px] font-bold text-[#292B3A] mb-2">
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
          <p class="text-[18px] font-bold text-[#292B3A] m-0">
            {{ section.title }}
          </p>

          <ul class="list-none flex flex-col gap-2.5 p-0 m-0">

            <li
              v-for="item in section.modules"
              :key="item.label"
            >
              <NuxtLink
                :to="item.to"
                class="text-[16px] font-normal  text-[#292B3A] hover:text-[#2374e1] no-underline hover:text-[#1a202c] transition-colors duration-200"
              >
                {{ item.label }}
              </NuxtLink>
            </li>

          </ul>
        </div>

        <!-- Contact -->
        <div class="flex flex-col gap-3">

          <p class="text-[18px] font-bold text-[#292B3A] m-0">
            Contact Us
          </p>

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
              @click="openMap"
                class="text-[16px] font-normal hover:text-[#2374e1] text-[#292B3A] leading-[1.45]"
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
                class="text-[16px] text-[#292B3A] hover:text-[#2374e1] font-normal leading-[1.45] no-underline hover:text-[#1a202c] transition-colors duration-200 break-all"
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
                :to="`tel:${contactPhoneDial}`"
                class="text-[16px] text-[#292B3A] hover:text-[#2374e1] leading-[1.45] no-underline hover:text-[#1a202c] transition-colors duration-200"
              >
                {{ contactPhone }}
              </NuxtLink>
            </li>

          </ul>
        </div>

      </div>
          <div class="col-span-full w-full mt-8">
      <div
        class=" flex flex-col sm:flex-row items-start sm:items-center justify-between flex-wrap gap-3 pb-4"
      >

        <p class="text-[18px] font-normal text-[#292B3A]  m-0">
          Copyright © 2026 Ambition Guru. All rights Reserved
        </p>

        <div class="flex items-center gap-2 flex-wrap text-[18px]">

         <span> Designed & Developed By</span>
          <NuxtLink to="https://sociair.com/" target="_blank">
          <img
              src="assets/logos/oneWindow.png"
              alt="One Window Logo"
              class="w-[30px] h-auto"
              loading="lazy"
          >
          </NuxtLink>
          <span>One Window Pvt. Ltd.</span>

        </div>
      </div>
    </div>
    </div>



    <!-- ── Go To Top ───────────────────────────────────── -->
    <!-- <transition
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
    </transition> -->

  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from "vue";

import instagram from "assets/img/insta.png";
import facebook from "assets/img/facebook.png";
import youtube from "assets/img/youtube.png";
import tiktok from "assets/img/tiktok.png";

const openMap = () => {
  const address = encodeURIComponent(contactAddress.value);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${address}`;
  window.open(mapUrl, "_blank");
};

// ─── Static Content ─────────────────────────────────────
const siteDescription =
  "Ambition Guru is a learning platform offering courses, exam preparation, books, and resources for personal and academic growth.";

const footerNavItems = [
  {
    key: "organization",
    title: "Organization",
    modules: [
      { label: "About Us", to: "/about" },
      { label: "Blog", to: "/blogs" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms-and-conditions" },
    ],
  },
  {
    key: "programs",
    title: "Programs",
    modules: [
      { label: "B.SC.CSIT", to: "/programs/bsc-csit" },
      { label: "BCA", to: "/programs/bca" },
      { label: "BBA", to: "/programs/bba" },
      { label: "MBA", to: "/programs/mba" },
    ],
  },
];

// ─── Legal Links ────────────────────────────────────────
// const legalLinks = [
//   { label: "Privacy Policy", to: "/privacy-policy" },
//   { label: "Terms & Conditions", to: "/terms-and-conditions" },
// ];

// ─── Static Social Media ────────────────────────────────
const socialMediaItems = computed(() => [
  {
    icon: instagram,
    alt: "Instagram",
    to: "https://www.instagram.com/ambitiongurucollege/",
  },
  {
    icon: tiktok,
    alt: "TikTok",
    to: "https://www.tiktok.com/@ambitiongurucollege",
  },
  {
    icon: facebook,
    alt: "Facebook",
    to: "https://www.facebook.com/AmbitionGuruCollege/",
  },
  {
    icon: youtube,
    alt: "YouTube",
    to: "http://youtube.com/@AmbitionGuruCollege",
  },
]);

// ─── Static Contact Info ───────────────────────────────
const contactAddress = computed(() => {
  return "Putalisadak, Kathmandu";
});

const contactEmail = computed(() => {
  return "info@ambitiongurucollege.edu.np";
});

const contactPhone = computed(() => {
  return "01-01-5970287";
});

const contactPhoneDial = computed(() => {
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

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>