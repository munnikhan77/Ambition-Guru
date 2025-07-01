<template>
  <UContainer class="px-4 py-20 sm:px-6 lg:px-8 max-w-screen-xl mx-auto">
    <div class="grid grid-cols-[30%_70%] gap-10 md:gap-30 lg:gap-[149px]">
      <div class="flex flex-col gap-10">
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img
            src="/assets/svgs/sociair-logo.svg"
            alt="Sociair Logo"
            class="h-[50.5px]"
          />
        </NuxtLink>

        <p class="P1 text-[#BDD5F6]">
          Enrich your business with our innovative tools and services. We will
          make sure you will yield maximum results.
        </p>

        <div class="flex gap-3">
          <NuxtLink to="/" class="flex items-center space-x-2">
            <img
              src="/assets/svgs/google-play.svg"
              alt="Sociair Logo"
              class="h-[48px]"
            />
          </NuxtLink>
          <NuxtLink to="/" class="flex items-center space-x-2">
            <img
              src="/assets/svgs/app-store.svg"
              alt="Sociair Logo"
              class="h-[48px]"
            />
          </NuxtLink>
        </div>
      </div>
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xxl:grid-cols-4 gap-y-10"
      >
        <div v-for="items in footerNavItems" :key="items.title">
          <h3 class="P1-M text-[#F0F8FE]">{{ items.title }}</h3>

          <ul class="flex flex-col gap-4 pt-6">
            <li v-for="item in items.modules" :key="item.label">
              <NuxtLink :to="item.to" class="P3 text-[#BDD5F6] hover:underline">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between mt-6">
      <div class="flex gap-[32px]">
        <div v-for="item in socialMediaItems" :key="item.to" class="">
          <NuxtLink :to="item.to" class="flex items-center space-x-2">
            <img :src="item.icon" :alt="item.alt" class="h-[32px]" />
          </NuxtLink>
        </div>
      </div>

      <div class="relative">
        <img
          src="/assets/svgs//linked-arrow.svg"
          alt="Demo Arrow"
          class="h-[60px] absolute -top-[60px] -right-[5px]"
        />

        <UButton
          to="/login"
          label="Book a Demo"
          class="bg-[#F0F8FE] px-[32px] py-[12px] text-[#2374E1] rounded-[100px]"
        />
      </div>
    </div>

    <div class="h-[1px] bg-[#454F5D] w-full my-6" />

    <div class="flex items-center justify-center gap-4">
      <div v-for="item in partnerships" :key="item.alt" class="">
        <div>
          <img :src="item.icon" :alt="item.alt" class="h-[40px]" />
        </div>
      </div>
    </div>

    <div class="h-[1px] bg-[#454F5D] w-full my-6" />

    <p class="P3 text-[#DEEAFB] text-center">2025 © All Rights Reserved</p>
  </UContainer>
</template>

<script setup lang="ts">
import facebook from "~/assets/svgs/facebook.svg";
import instagram from "~/assets/svgs/instagram.svg";
import twitter from "~/assets/svgs/twitter.svg";
import linkedin from "~/assets/svgs/linkedin.svg";
import youtube from "~/assets/svgs/youtube.svg";
import linkedin_marketing_partner from "~/assets/svgs/linkedin-marketing-partner.svg";
import meta_business_partner from "~/assets/svgs/meta-business-partner.svg";
import tiktok_marketing_partner from "~/assets/svgs/tiktok-marketing-partner.svg";

const footerNavItems = [
  {
    title: "Modules",
    modules: [
      { label: "Chat", to: "/chats" },
      {
        label: "Calls",
        to: "/calls",
      },
      { label: "Ecommerce", to: "/ecommerce" },
      { label: "Deals", to: "/deals" },
      { label: "Accounting", to: "/accounting" },
      { label: "Sales", to: "/sales" },
      { label: "Support", to: "/support" },
      { label: "Socials", to: "/socials" },
      { label: "Tickets", to: "/tickets" },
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
    ],
  },
  {
    title: "Resources",
    modules: [
      { label: "FAQ's", to: "/faq" },
      {
        label: "Help Center",
        to: "/help-center",
      },
    ],
  },
  {
    title: "Legal",
    modules: [
      { label: "Terms and Conditions", to: "/terms-and-conditions" },
      {
        label: "Privacy Policy",
        to: "/privacy-policy",
      },
    ],
  },
];

const socialMediaItems = [
  { icon: facebook, alt: "Facebook", to: "" },
  { icon: instagram, alt: "Instagram", to: "" },
  { icon: twitter, alt: "X", to: "" },
  { icon: linkedin, alt: "LinkedIn", to: "" },
  { icon: youtube, alt: "YouTube", to: "" },
];

const partnerships = [
  { icon: meta_business_partner, alt: "Meta Business Partner" },
  { icon: tiktok_marketing_partner, alt: "TikTok Marketing Partner" },
  { icon: linkedin_marketing_partner, alt: "LinkedIn Marketing Partner" },
];
</script>
