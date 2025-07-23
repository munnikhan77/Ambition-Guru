<template>
  <div class="mx-30 relative">
    <div class="gap-2 py-40">
      <ImageWithContent
        title="Conversations That"
        highlight="Connect"
        titleSuffix="and"
        highlightSuffix="Convert"
        description="Automatically capture every call with key details, notes, and context — no manual input required. Stay organized, every time you connect."
        class="w-full"
        size="lg"
        type="image"
        :imageSrc="chatHero"
        imageAlt="Sociair Chat Page Module"
        imageClass="absolute h-[520px] top-40 mb-20"
        buttonLabel="Try Sociair Chat"
        buttonTo="/"
      />
    </div>

    <div class="grid relative grid-cols-12 py-20">
      <div class="col-span-2 z-10 bg-white pr-50 w-[200px] mb-20">
        <div
          class="pt-80"
          style="position: sticky !important; top: 0px; right: 0px; z-index: 10"
        >
          <DashboardIcon
            v-for="(icon, i) in icons"
            :key="i"
            :imageSrc="icon.imageSrc"
            :title="icon.title"
          />
        </div>
      </div>

      <div class="col-span-10 pl-5">
        <div class="py-20">
          <CallToActionText
            title="Just The Way"
            highlight="Chat"
            titleSuffix="Should Be"
            layout="center"
            class="mb-10 w-[1200px] text-center"
          />
          <NuxtLink
            to="/"
            class="grid grid-cols-1 grid-rows-3 sm:grid-cols-2 lg:grid-cols-3 w-[967px] h-[432px] gap-6"
          >
            <Grid
              v-for="(post, i) in posts"
              :key="i"
              :imageSrc="post.imageSrc"
              :title="post.title"
              :borderColor="post.borderColor"
              :iconshadowClass="post.iconshadowClass"
              iconClass="w-[306px] h-[128px] rounded-[32px] flex flex-col px-8 py-6 gap-4"
              type="icon"
            />
          </NuxtLink>
        </div>

        <VideoWithTitle
          title="Turn Conversations Into"
          highlight="Outcomes"
          layout="center"
          :videoSrc="videoSrc"
          :playIcon="play_video"
          class="w-full h-[550px] py-20 mb-60"
        />
        <div class="">
          <img
            src="assets/svgs/instantlyBanner.svg"
            alt="quickBannar"
            class="absolute mt-30 pl-88"
          />
          <div class="py-40 w-[1140px] mx-auto">
            <ImageWithContent
              title="Your Favorite Replies, On"
              highlight="Standby"
              description="No more typing the same answers again and again. With Quick Replies, respond instantly, consistently, and with one click."
              size="m"
              type="image"
              titleClass="w-[418px]"
              :imageSrc="chatStandby"
              imageAlt="Sociair Call Page Module"
              imageClass="absolute left-165 w-[700px] h-[600px]"
              buttonLabel="Try it Call"
              buttonTo="/"
            />
          </div>
        </div>

        <div class="gap-10 py-20">
          <img
            src="assets/img/ChatAi.png"
            alt="Never miss Call"
            class="w-[976px]"
          />
          <CallToActionText
            title="Never Miss A"
            highlight="Call"
            titleSuffix=", Even On A"
            highlightSuffix="Move"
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
    <div>
      <GetStartedSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import CallToActionText from "~/components/home/CallToActionText.vue";
import ImageWithContent from "~/components/home/ImageWithContent.vue";
import VideoWithTitle from "~/components/home/VideoWithTitle.vue";
import Grid from "~/components/home/Grid.vue";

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

import messageIcon from "/assets/svgs/modulesIcon/messageIcon.svg";
import commentIcon from "/assets/svgs/modulesIcon/commentIcon.svg";

import chatHero from "/assets/img/chatHero.png";
import chatStandby from "/assets/img/chatStandby.png";

import GetStartedSection from "~/components/home/GetStartedSection.vue";
import DashboardIcon from "~/components/home/DashboardIcon.vue";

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
    imageSrc: messageIcon,
    title: "Messages",
  },
  {
    imageSrc: commentIcon,
    title: "Comments",
  },
];

// const item = ref([
// {
// label: "Messages",
// to: "/modules/messages",
// icon: messageIcon,
// },
// {
// label: "Comments",
// to: "/modules/comments",
// icon: commentIcon,
// },
// ]) as Ref<NavigationMenuItem[]>;
</script>
