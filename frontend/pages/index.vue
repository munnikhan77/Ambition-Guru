<template>
  <section>
    <div class="bg-[#FBFCFE] py-10 px-20 rounded-[80px]">
      <div class="flex flex-col items-center gap-6">
        <h3 class="D3">
          <GradientTextWrapper text="Super App" />
          <span class="text-[#444444]"> For Your Businesses </span>
        </h3>

        <p class="P3 text-[#73849B] max-w-xl text-center">
          Sociair gives you all the tools — CRM, communication, support, sales,
          and e-commerce — fully integrated in a single, modular platform.
        </p>

        <UButton
          to="/"
          label="Start a Free Trial"
          class="bg-[#2374E1] px-8 py-3 text-[#F0F8FE] rounded-[100px]"
        />
      </div>

      <img
        src="/assets/img/sociair-call-module-page.png"
        alt="Sociair Call Page Module"
        class="w-full pt-10"
      />
    </div>
  </section>

  <section>
    <div class="grid grid-cols-1 lg:grid-cols-2 items-center py-20">
      <div class="inline-flex flex-col gap-8">
        <h4 class="H2 text-[#2E353E]">
          Manage All Your
          <em class="not-italic text-[#E77619]"> Socials </em> in One Place
        </h4>

        <p class="P3 text-[#73849B]">
          Sociair lets you connect multiple social media profiles like Facebook,
          Instagram, LinkedIn, and more — so you can publish content, schedule
          posts, track analytics, and engage with your audience without
          switching between platforms.
        </p>

        <UButton
          to="/"
          label="Connect Profiles"
          class="bg-[#F0F8FE] px-[32px] py-[12px] text-[#2374E1] rounded-[100px] self-start"
        />
      </div>

      <div class="inline-flex items-center justify-center">
        <img
          src="/assets/svgs/manage-social-medias.svg"
          alt="Sociair Call Page Module"
          class="h-[472px] w-[500px]"
        />
      </div>
    </div>
  </section>

  <section>
    <div class="py-20">
      <h4 class="H2 text-[#2E353E] text-center">
        Discover the
        <em class="not-italic text-[#E77619]"> Power </em> of Each Module
      </h4>

      <div class="grid grid-cols-[60%_40%] items-center gap-[73px] mt-10">
        <div>
          <img
            src="/assets/img/sociair-call-module-page.png"
            alt="Sociair Call Page Module"
            class="w-full"
          />
        </div>
        <div>
          <img
            src="/assets/svgs/power-of-modules.svg"
            alt="Sociair Call Page Module"
            class="h-[402px]"
          />
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="py-20">
      <h4 class="H2 text-[#2E353E] text-center">
        Trusted By
        <em class="not-italic text-[#E77619]"> Teams </em> That Build Future
      </h4>

      <ClientsCarousel class="mt-10" />
    </div>
  </section>

  <GetToKnowSection />

  <section>
    <div class="grid grid-cols-2 items-center py-[80px] gap-20">
      <div class="flex flex-col gap-8">
        <h4 class="H2 text-[#2E353E] text-left">
          Run Your
          <em class="not-italic text-[#E77619]"> Business </em>
          <br />
          From Your Pocket
        </h4>

        <p class="P2 text-[#73849B]">
          Manage chats, track leads, close deals, and monitor performance – all
          from the mobile app. Whether you're at your desk or on the move,
          Sociair keeps you connected and in control.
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
      <div class="flex justify-end">
        <img :src="run_business_section" alt="Run Business" class="h-[574px]" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import GradientTextWrapper from "@/components/GradientTextWrapper.vue";
import ClientsCarousel from "@/components/ClientsCarousel.vue";
import GetToKnowSection from "@/components/home/GetToKnowSection.vue";

import run_business_section from "~/assets/img/run-business-section.png";
</script>

<style lang="scss" scoped></style>
