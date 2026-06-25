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
            class="w-[300px] h-[50px] object-contain brightness-0 shrink-0"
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
        <div class="mt-6 pb-5 sm:pb-0">
          <p class="text-[18px] font-bold text-[#292B3A] mb-2">
            Follow us on
          </p>

          <div class="flex items-center gap-2 flex-wrap">

            <NuxtLink
              v-for="item in socialMediaItems"
              :key="item.to"
              :to="item.to"
              target="_blank"
              class="flex items-center justify-center w-9 h-9 rounded-full bg-[#111827]  hover:bg-[#374151] hover:-translate-y-0.5 transition-all duration-200"
              :aria-label="item.alt"
            >
              <img
                :src="item.icon"
                :alt="item.alt"
                class="w-[22px] h-[22px] object-contain brightness-0 invert"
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
              class="flex items-center gap-2 group"
            >
              <span
                class="shrink-0 text-[#5c6a7c] group-hover:text-[#2374e1] transition-colors duration-200 flex items-center mt-0.5"
              >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-inherit">
              <path d="M14.5 9C14.5 10.3807 13.3807 11.5 12 11.5C10.6193 11.5 9.5 10.3807 9.5 9C9.5 7.61929 10.6193 6.5 12 6.5C13.3807 6.5 14.5 7.61929 14.5 9Z" fill="currentColor" stroke="currentColor" stroke-width="1.5"/>
              <path d="M18.2222 17C19.6167 18.9885 20.2838 20.0475 19.8865 20.8999C19.8466 20.9854 19.7999 21.0679 19.7469 21.1467C19.1724 22 17.6875 22 14.7178 22H9.28223C6.31251 22 4.82765 22 4.25311 21.1467C4.20005 21.0679 4.15339 20.9854 4.11355 20.8999C3.71619 20.0475 4.38326 18.9885 5.77778 17" stroke="currentColor" stroke-width="1.5"/>
              <path d="M13.2574 17.4936C12.9201 17.8184 12.4693 18 12.0002 18C11.531 18 11.0802 17.8184 10.7429 17.4936C7.6543 14.5008 3.51519 11.1575 5.53371 6.30373C6.6251 3.67932 9.24494 2 12.0002 2C14.7554 2 17.3752 3.67933 18.4666 6.30373C20.4826 11.1514 16.3536 14.5111 13.2574 17.4936Z" stroke="currentColor" stroke-width="1.5"/>
              </svg>
              </span>

              <span
              @click="openMap"
                class="text-[16px] font-normal hover:text-[#2374e1] group-hover:text-[#2374e1] text-[#292B3A] leading-[1.45]"
              >
                {{ contactAddress }}
              </span>
            </li>

            <!-- Email -->
            <li
              v-if="contactEmail"
              class="flex items-center gap-2 group"
            >
              <span
                class="shrink-0 text-[#5c6a7c] group-hover:text-[#2374e1] transition-colors duration-200 flex items-center mt-0.5"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-inherit">
                <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22 6L12 13L2 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>

              <NuxtLink
                :to="`mailto:${contactEmail}`"
                class="text-[16px] text-[#292B3A] hover:text-[#2374e1] group-hover:text-[#2374e1] font-normal leading-[1.45] no-underline hover:text-[#1a202c] transition-colors duration-200 break-all"
              >
                {{ contactEmail }}
              </NuxtLink>
            </li>

            <!-- Phone -->
            <li
              v-if="contactPhone"
              class="flex items-end gap-2 group"
            >
              <span
                class="shrink-0 text-[#5c6a7c] group-hover:text-[#2374e1] transition-colors duration-200 flex items-center mt-0.5"
              >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-inherit">
              <g clip-path="url(#clip0_320_1274)">
              <path d="M4 3.44434H7.5C7.80454 3.44434 8.05566 3.69546 8.05566 4C8.05566 5.29508 8.2632 6.53946 8.64648 7.70215V7.70312C8.70901 7.90208 8.66346 8.11762 8.50586 8.27539L6.07715 10.7041L6.22363 10.9912C7.70663 13.9057 10.0956 16.2833 13.0078 17.7754L13.2949 17.9229L13.5244 17.6943L15.7246 15.4941C15.875 15.3439 16.0973 15.2956 16.2861 15.3604L16.291 15.3623C17.4558 15.747 18.7127 15.9541 20 15.9541C20.3045 15.9541 20.5555 16.2053 20.5557 16.5098V20C20.5557 20.3045 20.3045 20.5557 20 20.5557C10.8555 20.5557 3.44434 13.1445 3.44434 4C3.44434 3.69546 3.69546 3.44434 4 3.44434Z" fill="currentColor" stroke="currentColor" stroke-width="0.888889"/>
              </g>
              <defs>
              <clipPath id="clip0_320_1274">
              <rect width="24" height="24" fill="white"/>
              </clipPath>
              </defs>
              </svg>
              </span>

              <NuxtLink
                :to="`tel:${contactPhoneDial}`"
                class="text-[16px] text-[#292B3A] hover:text-[#2374e1] group-hover:text-[#2374e1] leading-[1.45] no-underline hover:text-[#1a202c] transition-colors duration-200"
              >
                {{ contactPhone }}
              </NuxtLink>
            </li>

          </ul>
        </div>

      </div>
          <div class="col-span-full w-full">
            <div class="w-full h-[1px] bg-[#dadbe2] mt-8 mb-6"></div>

      <div
        class=" flex flex-col sm:flex-row items-start sm:items-center justify-between flex-wrap gap-3 pb-6"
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
import { useNuxtApp } from "#app";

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

const programs = ref<{ label: string; to: string }[]>([])

const { $api } = useNuxtApp() as any

const fetchPrograms = async () => {
  try {
    const res = await $api.get('site/courses')
    programs.value = res.data.data.map((course: any) => ({
      label: course.abbreviation,
      to: `/programs/${course.slug}`,
    }))
  } catch (err) {
    console.error('Footer courses fetch error:', err)
  }
}

const footerNavItems = computed(() => [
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
    modules: programs.value,
  },
]);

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

const _goToTop = () => {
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
  fetchPrograms();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>