<template>
  <HeroSection />
  <div class="relative w-full">
    <img
      src="assets/svgs/m-baner.svg"
      alt="quickBannar"
      class="absolute mt-12 pl-106"
    />
    <ImageWithContent
      title="Manage All Your"
      highlight="Socials"
      titleSuffix=" in One Place"
      description="Sociair lets you connect multiple social media profiles like Facebook,
      Instagram, LinkedIn, and more — so you can publish content, schedule
      posts, track analytics, and engage with your audience without
      switching between platforms."
      type="image"
      :imageSrc="socialMedia"
      imageAlt="Sociair Call Page Module"
      buttonLabel="Connect Profiles"
      buttonTo="/"
    />
  </div>

  <section>
    <div class="py-20">
      <CallToActionText
        title="Discover the"
        highlight="Power"
        titleSuffix=" of Each Module"
        size="sm"
        layout="center"
      />

      <div class="grid grid-cols-[60%_40%] items-center gap-[73px] py-10 px-20">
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
      <CallToActionText
        title="Trusted By"
        highlight="1000+"
        titleSuffix="Business And Counting"
        size="sm"
        layout="center"
      />

      <ClientsCarousel class="mt-10" />
    </div>
  </section>

  <ImageWithContent
    layout="reverse"
    title="Get To Know"
    highlight="Sociair"
    description=" Sociair is more than just a CRM — it’s a complete business operating
            system. From customer engagement and communication to e-commerce and
            analytics, we bring everything together in one intelligent,
            intuitive platform."
    description2=" Our mission is simple: to empower growing businesses with the tools
            they need to work smarter, move faster, and scale seamlessly."
    type="video"
    imageClass="w-[600px] h-[394px] rounded-[20px] object-cover"
    :videoSrc="GetToKnow"
    :playIcon="play_video"
    imageAlt="what we are image"
    buttonLabel="Learn More"
    buttonTo="/"
  />
  <!-- <GetToKnowSection /> -->

  <section>
    <img
      src="assets/svgs/pocketBanner.svg"
      alt="quickBannar"
      class="absolute mt-25 pl-75"
    />
    <div class="grid grid-cols-1 lg:grid-cols-2 items-center py-10 px-20">
      <div class="max-w-[490px] text-center lg:text-left flex flex-col gap-6">
        <CallToActionText
          title="Run Your"
          highlight="Business"
          title-suffix="From Your Pocket"
          title-class="w-[355px]"
          description=" Manage chats, track leads, close deals, and monitor performance – all
          from the mobile app. Whether you're at your desk or on the move,
          Sociair keeps you connected and in control."
        />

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
        <img
          :src="run_business_section"
          alt="Run Business"
          class="relative right-0 h-[574px]"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import GradientTextWrapper from "@/components/GradientTextWrapper.vue";
import ClientsCarousel from "@/components/ClientsCarousel.vue";
import GetToKnowSection from "@/components/home/GetToKnowSection.vue";
import HeroSection from "@/components/home/HeroSection.vue";
import play_video from "@/assets/svgs/play_video.svg";

import run_business_section from "~/assets/img/run-business-section.png";
import CallToActionText from "~/components/home/CallToActionText.vue";
import ImageWithContent from "~/components/home/ImageWithContent.vue";
import socialMedia from "/assets/svgs/manage-social-medias.svg";
import GetToKnow from "/assets/videos/testvideo.mp4";
</script>

<style lang="scss" scoped></style>
