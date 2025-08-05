<template>
  <div class="bg-[#FBFCFE]">
    <HeroSection />
    <SocialMedia />
    <ClientsCarousel class="pb-20" />

    <ReadyToSimplify />

    <VideoWithTitle
      title="Discover the"
      highlight="Power"
      titleSuffix="of Each Module"
      layout="center"
      :videoSrc="videoSrc"
      :playIcon="play_video"
    />
    <div class="relative w-full">
      <img
        src="assets/svgs/m-baner.svg"
        alt="quickBannar"
        class="absolute left-30 pt-25 pl-80 z-10"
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
      imageClass="w-[600px] h-[400px] rounded-[20px] object-cover"
      :videoSrc="GetToKnow"
      :playIcon="play_video"
      imageAlt="what we are image"
      buttonLabel="Learn More"
      buttonTo="/"
    />

    <Inspire />
    <section
      class="relative w-full"
      style="
        background: linear-gradient(
          110.87deg,
          rgba(240, 248, 254, 0.02) 23.78%,
          rgba(240, 248, 254, 0.2) 29.51%,
          rgba(240, 248, 254, 0.3) 33.56%
        );
      "
    >
      <img
        src="assets/svgs/pocketBanner.svg"
        alt="quickBannar"
        class="absolute pt-35 pl-85 z-10"
      />
      <div
        class="grid grid-cols-1 lg:grid-cols-2 items-center py-20 pl-30 relative"
        ,
      >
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

    <WhatTheySay />
    <div class="py-20">
      <CallToActionText title="Sociair" highlight="Says" layout="center" />
      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-30 py-10 justify-items-center"
      >
        <Grid
          v-for="(post, i) in posts"
          :key="i"
          :imageSrc="post.imageSrc"
          :title="post.title"
          :description="post.description"
          shadow="yes"
          class="w-[384px] h-[406px] gap-4"
          type="image"
          button="yes"
          buttonLabel="Read More"
          buttonTo="blogs/detail"
        />
        <!-- :buttonTo="`/blogs/detail/${post.id}`" -->
      </div>

      <div class="w-full flex justify-center">
        <UButton
          to="/blogs"
          label="See All"
          class="px-6 py-3 text-[#F0F8FE] bg-[#2374E1] rounded-full"
        />
      </div>
    </div>

    <FAQ />
    <GetStartedSection />
  </div>
</template>

<script setup lang="ts">
import { UButton } from "#components";

import Grid from "~/components/Grid.vue";
import HeroSection from "@/components/home/HeroSection.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
import CallToActionText from "~/components/CallToActionText.vue";
import ImageWithContent from "~/components/ImageWithContent.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";
import ClientsCarousel from "~/components/home/ClientsCarousel.vue";

import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";

import run_business_section from "~/assets/img/run-business-section.png";
import socialMedia from "/assets/svgs/manage-social-medias.svg";
import GetToKnow from "/assets/videos/testvideo.mp4";

import blog1 from "@/assets/img/blog1.png";
import blog2 from "@/assets/img/blog2.png";
import blog3 from "@/assets/img/blog3.png";
import ReadyToSimplify from "~/components/home/ReadyToSimplify.vue";
import UiButton from "~/components/UiButton.vue";
import SocialMedia from "~/components/home/animation/socialMedia.vue";
import FAQ from "~/components/home/FAQ.vue";
import Inspire from "~/components/home/Inspire.vue";
import WhatTheySay from "~/components/home/WhatTheySay.vue";

const posts = [
  {
    imageSrc: blog1,
    title: "How Sociair Handles Social Media So You Don't Have To",
    description:
      "Struggling to manage Instagram, Facebook, and LinkedIn separately? Sociair lets you plan...",
  },
  {
    imageSrc: blog2,
    title: "How Sociair Makes Customer Support Delightfully Easy",
    description:
      "Answer tickets, chats, and emails from one unified inbox. Discover how your support ...",
  },
  {
    imageSrc: blog3,
    title: "Say Goodbye to Multiple Tools — Sociair Brings It All Together",
    description:
      "Switching between CRMs, marketing tools, and helpdesks? See how Sociair replaces them all ...",
  },
];
</script>
