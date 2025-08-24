<template>
  <div class="bg-[#FBFCFE]">
          <!-- Hero Section -->
          <div
      class="gap-2 py-40"
      style="
        background: linear-gradient(
          180.42deg,
          rgba(240, 248, 254, 0.04) -20.35%,
          rgba(240, 248, 254, 0.25) 5.55%,
          rgba(240, 248, 254, 0.35) 32.96%,
          rgba(253, 242, 251, 0.4) 70.36%,
          rgba(253, 242, 251, 0.2) 100.34%
        );
      "
    >
      <ImageWithContent
        title="Conversations That"
        highlight="Connect"
        titleSuffix="and"
        highlightSuffix="Convert"
        description="Automatically capture every call with key details, notes, and context — no manual input required. Stay organized, every time you connect."
        class="w-full !p-0 !m-0"
        size="lg"
        type="image"
        :imageSrc="chatHero"
        imageAlt="Sociair Chat Page Module"
        imageClass="absolute h-[520px] mt-20 mb-20"
        buttonLabel="Try Sociair Chat"
        buttonTo="/"
      />
    </div>
<div class="web-container">
    <div class="grid grid-cols-15">
      <div class="col-span-2 z-10 bg-[#FBFCFE] w-[200px] mb-20">
        <div
          class="pt-80"
          style="position: sticky !important; top: 0px; right: 0px; z-index: 10"
        >
          <DashboardIcon
            v-for="(icon, i) in icons"
            :key="i"
            :imageSrc="icon.imageSrc"
            :title="icon.title"
            :bgColor="icon.bgColor"
          />
        </div>
      </div>

      <!-- <USeparator
        orientation="vertical"
        style="border: 1px solid var(--ShadesofPrimary-100, #deeafb)"
        class="h-full gap-20"
      /> -->

      <div class="col-span-1 flex justify-center w-10px">
        <div class="w-px bg-[#DEEAFB] h-full" />
      </div>

      <!-- Main Content -->
      <div class="col-span-12 pr-30">
        <div class="py-20">
          <CallToActionText
            title="Just The Way"
            highlight="Chat"
            titleSuffix="Should Be"
            layout="center"
            class="mb-10 w-[1400px] text-center"
          />

          <div
            class="grid grid-cols-1 grid-rows-3 sm:grid-cols-2 lg:grid-cols-3 w-full h-[432px] gap-6 items-center mx-auto"
          >
            <Grid
              v-for="(post, i) in posts"
              :key="i"
              :imageSrc="post.imageSrc"
              :title="post.title"
              :borderColor="post.borderColor"
              :iconshadowClass="post.iconshadowClass"
              iconClass="w-[400px] h-[128px] rounded-[32px] flex flex-col px-8 py-6 gap-4"
              type="icon"
            />
          </div>
        </div>

        <VideoWithTitle
          title="Turn Conversations Into"
          highlight="Outcomes"
          layout="center"
          :videoSrc="videoSrc"
          :playIcon="play_video"
          class="w-full h-[550px] py-20"
        />

        <div class="mt-80 mb-60 relative">
          <img
            src="assets/svgs/instantlyBanner.svg"
            alt="quickBannar"
            class="absolute mt-30 pl-120"
          />
          <div class="pt-50">
            <ImageWithContent
              title="Your Favorite Replies, On"
              highlight="Standby"
              description="No more typing the same answers again and again. With Quick Replies, respond instantly, consistently, and with one click."
              size="m"
              type="image"
              Class="!p-0 !m-0"
              :imageSrc="chatStandby"
              imageAlt="Sociair Call Page Module"
              imageClass="absolute right-[-120px] w-[520px] h-[574px] top-0 overflow-visible"
              buttonLabel="Try it Call"
              buttonTo="/"
              textWrapperClass="!w-[200px]"
            />
          </div>
        </div>

        <div class="gap-10 py-20">
         <div class="flex justify-center items-center">
          <img
            src="assets/img/ChatAi.png"
            alt="Never miss Call"
            class="w-[976px]"
          /> 
         </div>
          <CallToActionText
            title="Your AI Assistant That Never"
            highlight="Misses"
            titleSuffix="A"
            highlightSuffix="Call"
            layout="center"
            class="mt-10"
          />
          <div class="flex items-center justify-center mt-10 gap-3">
            <NuxtLink to="/" class="flex items-center space-x-2">
              <img
                src="/assets/svgs/google-play.svg"
                alt="Sociair Logo"
                class="h-[48px] flex items-center"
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
      </div>
    </div>

    <!-- Get Started Section -->
    <div>
      <GetStartedSection />
    </div>
</div>
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import CallToActionText from "~/components/CallToActionText.vue";
import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
import Grid from "~/components/Grid.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";
import DashboardIcon from "~/components/modules/DashboardIcon.vue";

import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";

import link from "/assets/svgs/modulesIcon/link.svg";
import message from "/assets/svgs/modulesIcon/message.svg";
import thunder from "/assets/svgs/modulesIcon/thunder.svg";
import indicator from "/assets/svgs/modulesIcon/indicator.svg";
import search from "/assets/svgs/modulesIcon/search.svg";
import chatInterface from "/assets/svgs/modulesIcon/chatInterface.svg";
import multiTab from "/assets/svgs/modulesIcon/multiTab.svg";
import setting from "/assets/svgs/modulesIcon/setting.svg";

import messageIconBold from "/assets/svgs/messageIconBold.svg";
import commentIcon from "/assets/svgs/modulesIcon/commentIcon.svg";

import chatHero from "/assets/img/chatHero.png";
import chatStandby from "/assets/img/chatStandby.png";

const posts = [
  {
    imageSrc: link,
    title: "Powerful Message Tools",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: message,
    title: "Smart Conversation Hub",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: thunder,
    title: "Quick Reply Shortcuts",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: indicator,
    title: "Real Time Indicators",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: search,
    title: "Search, Filter & Sort",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: chatInterface,
    title: "Unified Chat Interface",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: multiTab,
    title: "Multi-Tab Navigation",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: setting,
    title: "Unified Chat Interface",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
];

const icons = [
  {
    imageSrc: messageIconBold,
    title: "Messages",
    bgColor: "bg-[#F0F8FE]",
  },
  {
    imageSrc: commentIcon,
    title: "Comments",
    bgColor: "bg-white",
  },
];
</script>
