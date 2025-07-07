<template>
  <div class="max-w-[1200px] mx-auto py-10 px-2">
    <div
      class="max-w-[1200px] mx-auto grid grid-cols-[60%_40%] items-center gap-10"
    >
      <!-- Contact Form -->
      <div class="max-w-[668px] text-center lg:text-left flex flex-col gap-6">
        <h2
          class="font-semibold text-[48px] sm:text-[40px] lg:text-[48px] leading-[130%] font-sans"
        >
          Get In <span class="text-[#E77619]">Touch</span>
        </h2>

        <form class="flex flex-col gap-6">
          <UFormField label="Full Name" class="text-[16px] text-[#5C6A7C]">
            <UInput
              type="text"
              placeholder="Enter your full name"
              class="w-full rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </UFormField>
          <UFormField label="Phone Number" class="text-[16px] text-[#5C6A7C]">
            <UInput
              type="tel"
              placeholder="Enter your phone number"
              class="w-full rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </UFormField>
          <UFormField label="Email Address" class="text-[16px] text-[#5C6A7C]">
            <UInput
              type="email"
              placeholder="Enter your email address"
              class="w-full rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </UFormField>
          <UFormField
            label="How can we help?"
            class="text-[16px] text-[#5C6A7C]"
          >
            <UTextarea
              :rows="4"
              placeholder="How can we help?"
              class="w-full rounded-[20px] border border-[#DEEAFB] px-5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </UFormField>
          <UButton
            to="/"
            label="Submit"
            type="submit"
            class="bg-[#2374E1] px-75 py-3 text-[#F0F8FE] rounded-[100px]"
          />
        </form>
      </div>

      <!-- Contact Info Box -->
      <div
        class="relative w-full lg:w-[452px] h-[637px] p-8 rounded-[40px] border border-[#FBEADD] bg-[#FEF8F3] flex flex-col justify-between"
      >
        <!-- Top-left image -->
        <img
          src="/assets/img/SociairDecorUp.png"
          alt="Corner Decoration"
          class="w-[110px] h-[75px] absolute top-0 left-0 rounded-l-[40px]"
        />

        <!-- Bottom-right image -->
        <img
          src="/assets/img/SociairDecorDown.png"
          alt="Corner Decoration"
          class="w-[100px] h-[100.53px] absolute bottom-0 right-0 rounded-r-[40px]"
        />
        <!-- Info Content -->
        <div class="flex flex-col gap-6">
          <h3 class="text-xl font-semibold">
            Contact <span class="text-[#E77619]">Information</span>
          </h3>
          <p class="text-sm text-gray-600">
            Fill up the form and our team will get back to you within 24 hours
          </p>
          <div class="flex items-start gap-3 text-sm text-gray-700">
            <span>+977 01-2285456</span>
          </div>
          <div class="flex items-start gap-3 text-sm text-gray-700">
            <span>info@sociair.com</span>
          </div>
          <div class="flex items-start gap-3 text-sm text-gray-700">
            <span>DurbarMarg, Kathmandu</span>
          </div>
        </div>
        <!-- socials -->
        <div class="flex gap-[32px] py-20">
          <div v-for="item in socialMediaItems" :key="item.to" class="">
            <NuxtLink :to="item.to" class="flex items-center space-x-2">
              <img :src="item.icon" :alt="item.alt" class="h-[32px]" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UButton, UTextarea } from "#components";
import facebook from "~/assets/svgs/facebook.svg";
import instagram from "~/assets/svgs/instagram.svg";
import twitter from "~/assets/svgs/twitter.svg";
import linkedin from "~/assets/svgs/linkedin.svg";
import youtube from "~/assets/svgs/youtube.svg";
const socialMediaItems = [
  { icon: facebook, alt: "Facebook", to: "" },
  { icon: instagram, alt: "Instagram", to: "" },
  { icon: twitter, alt: "X", to: "" },
  { icon: linkedin, alt: "LinkedIn", to: "" },
  { icon: youtube, alt: "YouTube", to: "" },
];
</script>
