<template>
    <div class="web-container !pb-8">
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-38">
        <div class="flex flex-col gap-10">
          <NuxtLink to="/" class="flex items-center space-x-2">
            <img
              src="/assets/svgs/sociair-new-logo.svg"
              alt="Sociair Logo"
              class="h-[50.5px]"
              loading="lazy"
            />
          </NuxtLink>

          <p class="P1 text-[#BDD5F6]">
            Enrich your business with our innovative tools and services. We will
            make sure you will yield maximum results.
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-y-10">
          <div v-for="items in footerNavItems" :key="items.title">
            <h3 class="P1-M text-[#F0F8FE]">{{ items.title }}</h3>

            <ul class="flex flex-col gap-4 pt-6">
              <li v-for="item in items.modules" :key="item.label">
                <button
                  v-if="item.label === 'Delete Account'"
                  class="P3 text-[#BDD5F6] hover:underline text-left cursor-pointer"
                  @click="showDeleteModal = true"
                >
                  {{ item.label }}
                </button>
                <NuxtLink
                  v-else
                  :to="item.to"
                  class="P3 text-[#BDD5F6] hover:underline"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 sm:gap-6 mt-6">
        <div class="flex gap-2 sm:gap-3 order-1">
          <NuxtLink
            to="https://play.google.com/store/apps/details?id=com.onewinme.sociair&pcampaignid=web_share"
            target="_blank"
            class="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <img
              src="/assets/svgs/google-play.svg"
              alt="Google Play Store"
              class="h-10 sm:h-12 lg:h-[48px] object-contain"
            />
          </NuxtLink>
          <NuxtLink
            to="https://apps.apple.com/us/app/sociair/id1637406080"
            target="_blank"
            class="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <img
              src="/assets/svgs/app-store.svg"
              alt="App Store"
              class="h-10 sm:h-12 lg:h-[48px] object-contain"
            />
          </NuxtLink>
        </div>
        <div class="flex gap-4 sm:gap-6 lg:gap-[32px] cursor-pointer order-2">
          <div v-for="item in socialMediaItems" :key="item.to" class="">
            <NuxtLink :to="item.to" target="_blank" class="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <img :src="item.icon" :alt="item.alt" class="h-6 sm:h-7 lg:h-[32px] object-contain" />
            </NuxtLink>
          </div>
        </div>

      </div>
      <!-- <div class="relative">
        <img
          src="/assets/svgs//linked-arrow.svg"
          alt="Demo Arrow"
          class="h-[60px] absolute -top-[60px] -right-[5px]"
        />

        <UButton
          to="/login"
          label="Book a Demo"
          class="bg-[#F0F8FE] px-[32px] py-[12px] text-[#2374E1] rounded-[100px] hidden lg:block"
        />
      </div> -->
      <div class="h-[1px] bg-[#454F5D] w-full my-6" />
      <div class="flex flex-col lg:flex-row justify-between gap-6 lg:gap-8">

        <div class="flex items-center justify-center lg:justify-start gap-3 sm:gap-4 flex-wrap">
          <div v-for="item in partnerships" :key="item.alt" class="">
            <div>
              <img :src="item.icon" :alt="item.alt" class="h-8 sm:h-10 lg:h-[40px] object-contain" />
            </div>
          </div>
        </div>

        <div class="lg:hidden h-[1px] bg-[#454F5D] w-full my-4 sm:my-6" />

        <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4 sm:gap-6 lg:gap-10">
          <div v-if="contactPhone" class="flex items-center gap-2">
            <img src="/assets/svgs/phone.svg" alt="phone" class="h-5 sm:h-6 lg:h-[24px] flex-shrink-0" />
            <NuxtLink :to="`tel:${contactPhone}`" target="_blank" class="text-[#DEEAFB] text-sm sm:text-base hover:text-white transition-colors"
              >{{ contactPhone }}</NuxtLink
            >
          </div>
          <div v-if="contactEmail" class="flex items-center gap-2">
            <img src="/assets/svgs/mail.svg" alt="mail" class="h-5 sm:h-6 lg:h-[24px] flex-shrink-0" />
            <NuxtLink :to="`mailto:${contactEmail}`" target="_blank" class="text-[#DEEAFB] text-sm sm:text-base hover:text-white transition-colors"
              >{{ contactEmail }}</NuxtLink
            >
          </div>
        </div>
      </div>
      <div class="h-[1px] bg-[#454F5D] w-full my-6" />


      <p class="P3 text-[#DEEAFB] text-center">
        {{ new Date().getFullYear() }} &copy; All Rights Reserved
      </p>
      <!-- Floating Go to Top Button -->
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
          class="w-12 h-12 flex items-center justify-center fixed bottom-20 right-5 bg-[#2374E1] text-white rounded-full shadow-lg hover:bg-[#1e63c0] transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 z-50"
          aria-label="Go to top"
          @click="goToTop"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            class="text-white"
          >
            <path
              d="M18 15l-6-6-6 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </transition>
    </div>
    <DeleteAccountModal
      :show-delete-modal="showDeleteModal"
      @close="showDeleteModal = false"
    />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from "vue";
import { useWebsiteInfoStore } from "~/stores/websiteinfo";

import facebook from "~/assets/svgs/facebook.svg";
import instagram from "~/assets/svgs/instagram.svg";
import twitter from "~/assets/svgs/twitter.svg";
import linkedin from "~/assets/svgs/linkedin.svg";
import youtube from "~/assets/svgs/youtube.svg";
import linkedin_marketing_partner from "~/assets/svgs/linkedin-marketing-partner.svg";
import meta_business_partner from "~/assets/svgs/meta-business-partner.svg";
import tiktok_tech_partner from "~/assets/svgs/tiktok-tech-partner.svg";
import whatsapp_tech_provider from "~/assets/svgs/whatsapp-tech-provider.svg";
import DeleteAccountModal from "../modals/DeleteAccountModal.vue";
// import arrowDownIcon from "assets/svgs/arrow-down.svg";

// import { HugeiconsIcon } from "@hugeicons/vue";
//import ArrowUp01Icon from "@hugeicons-pro/core-stroke-rounded";

const showDeleteModal = ref(false);
const websiteInfoStore = useWebsiteInfoStore();

const footerNavItems = [
  {
    title: "Modules",
    modules: [
      { label: "Social Media", to: "/modules/socialmedia" },
      { label: "Ecommerce", to: "/modules/ecommerce" },
      { label: "Tickets", to: "/modules/ticket" },
      { label: "Chats", to: "/modules/chat" },
      { label: "Calls", to: "/modules/call" },

      // { label: "Chat", to: "/modules/chat" },
      // { label: "Calls", to: "/modules/call" },
      // { label: "Deals", to: "" },
      // { label: "Accounting", to: "" },
      // { label: "Sales", to: "" },
      // { label: "Support", to: "" },
      // { label: "Tickets", to: "" },
    ],
  },
  {
    title: "Company",
    modules: [
      { label: "About", to: "/about" },
      {
        label: "Contact",
        to: "/contact",
      },
      { label: "FAQ's", to: "/#faq" },
    ],
  },
  // {
  //   title: "Resources",
  //   modules: [
  //     { label: "FAQ's", to: "/#faq" },
  //     {
  //       label: "Help Center",
  //       to: "/help-center",
  //     },
  //   ],
  // },
  {
    title: "Legal",
    modules: [
      { label: "Terms and Conditions", to: "/terms-and-conditions" },
      {
        label: "Privacy Policy",
        to: "/privacy-policy",
      },
      {
        label: "Information Security Policy",
        to: "/information-security-policy",
      },
      {
        label: "Child Safety Standards",
        to: "/child-safety-standards",
      },
    ],
  },
  {
    title: "Account",
    modules: [
      { label: "Delete Account", to: "" },
      { label: "Report an Issue", to: "/report-issue" },
    ],
  },
  
];

// Define socialInfo first
const socialInfo = computed(() => {
  const data = websiteInfoStore.socialInfo as any;
  if (!data || Object.keys(data).length === 0) return [];

  const items = [];
  if (data.facebook) items.push({ icon: facebook, alt: "Facebook", to: data.facebook });
  if (data.instagram) items.push({ icon: instagram, alt: "Instagram", to: data.instagram });
  if (data.twitter) items.push({ icon: twitter, alt: "X", to: data.twitter });
  if (data.linkedin) items.push({ icon: linkedin, alt: "LinkedIn", to: data.linkedin });
  if (data.youtube) items.push({ icon: youtube, alt: "YouTube", to: data.youtube });

  return items;
});

// Use a fallback when API hasn’t loaded yet
const defaultSocials = [
  { icon: facebook, alt: "Facebook", to: "https://www.facebook.com/sociair" },
  { icon: instagram, alt: "Instagram", to: "https://www.instagram.com/sociair_official" },
  { icon: twitter, alt: "X", to: "https://x.com/sociair" },
  { icon: linkedin, alt: "LinkedIn", to: "https://www.linkedin.com/company/sociair/" },
  { icon: youtube, alt: "YouTube", to: "https://www.youtube.com/@sociair1390" },
];

// Computed that merges API or fallback
const socialMediaItems = computed(() => {
  return socialInfo.value.length > 0 ? socialInfo.value : defaultSocials;
});

const partnerships = [
  { icon: meta_business_partner, alt: "Meta Business Partner" },
  { icon: tiktok_tech_partner, alt: "TikTok Marketing Partner" },
  { icon: linkedin_marketing_partner, alt: "LinkedIn Marketing Partner" },
  { icon: whatsapp_tech_provider, alt: "WhatsApp Marketing Partner" },
];
const goToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const showGoToTop = ref(false);

const handleScroll = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolledPercentage = (scrollTop / docHeight) * 100;

  showGoToTop.value = scrolledPercentage >= 35;
};

// Contact info from API
const contactPhone = computed(() => {
  const data = websiteInfoStore.contactInfo as any;
  if (data?.contact_numbers && data.contact_numbers.length > 0) {
    return data.contact_numbers[0];
  }
  return "+977-01-5970467"; // Fallback
});

const contactEmail = computed(() => {
  const data = websiteInfoStore.contactInfo as any;
  return data?.email || "info@sociair.com"; // Fallback
});

onMounted(async () => {
  window.addEventListener("scroll", handleScroll);
  await websiteInfoStore.getContactInfo();
  await websiteInfoStore.getSocialInfo();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
