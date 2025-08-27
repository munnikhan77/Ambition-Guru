<template>
  <div class="bg-[#FBFCFE] overflow-x-hidden">
    <div
      class="gap-2"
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
        class="w-full"
        size="lg"
        type="image"
        :imageSrc="chatHero"
        imageAlt="Sociair Chat Page Module"
        imageClass="h-[400px] md:h-[520px]"
        buttonLabel="Try Sociair Chat"
        buttonTo="/"
      />
    </div>

    <div class="web-container">
      <div class="grid grid-cols-1 md:grid-cols-15">
        <div class="col-span-1 md:col-span-2 z-10 bg-[#FBFCFE] w-full md:w-[200px] overflow-hidden">
          <div class="flex md:hidden border-b border-gray-200 px-4 py-8 mt-20">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'flex-1 px-4 py-3 text-sm font-medium text-center transition-colors duration-200',
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700'
              ]"
            >
              <div class="flex items-center justify-center gap-2">
                <img :src="tab.icon" :alt="tab.title" class="w-5 h-5" />
                {{ tab.title }}
              </div>
            </button>
          </div>
          <div class="hidden md:block pt-80" style="position: sticky !important; top: 0px; right: 0px; z-index: 10">
            <div
              v-for="(icon, i) in icons"
              :key="i"
              @click="(event) => { event.preventDefault(); activeTab = icon.tabId }"
              :class="[
                'cursor-pointer transition-all duration-200',
                activeTab === icon.tabId ? 'transform scale-105' : 'hover:transform hover:scale-102'
              ]"
            >
              <DashboardIcon
                :imageSrc="icon.imageSrc"
                :title="icon.title"
                :bgColor="activeTab === icon.tabId ? icon.activeBgColor : icon.bgColor"
                :to="''"
              />
            </div>
          </div>
        </div>

        <div class="hidden md:col-span-1 md:flex justify-center w-10px">
          <div class="w-px bg-[#DEEAFB] h-full" />
        </div>

        <div class="col-span-1 md:col-span-12 pr-0 md:pr-30 px-4 md:px-0">
          <div class="py-10 md:py-20">
            <CallToActionText
              title="Just The Way"
              highlight="Chat"
              titleSuffix="Should Be"
              layout="center"
              class="mb-8 md:mb-10 w-full text-center"
            />

            <div class="p-0 md:p-4">
              <div v-if="activeTab === 'messages'" class="space-y-4">
                <div
                  class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-4 md:gap-6 items-center mx-auto"
                >
                  <Grid
                    v-for="(post, i) in posts"
                    :key="i"
                    :imageSrc="post.imageSrc"
                    :title="post.title"
                    :borderColor="post.borderColor"
                    :iconshadowClass="post.iconshadowClass"
                    :iconClass="'w-full max-w-[400px] h-[100px] sm:h-[128px] rounded-[16px] md:rounded-[32px] flex flex-col px-4 py-3 sm:px-6 md:px-8 sm:py-6 gap-2 sm:gap-4 mx-auto'"
                    type="icon"
                  />
                </div>
              </div>

              <div v-if="activeTab === 'comments'" class="space-y-4">
                <div
                  class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-4 md:gap-6 items-center mx-auto"
                >
                  <Grid
                    v-for="(post, i) in commentPosts"
                    :key="i"
                    :imageSrc="post.imageSrc"
                    :title="post.title"
                    :borderColor="post.borderColor"
                    :iconshadowClass="post.iconshadowClass"
                    :iconClass="'w-full max-w-[400px] h-[100px] sm:h-[128px] rounded-[16px] md:rounded-[32px] flex flex-col px-4 py-3 sm:px-6 md:px-8 sm:py-6 gap-2 sm:gap-4 mx-auto'"
                    type="icon"
                  />
                </div>
              </div>
            </div>
          </div>

          <VideoWithTitle
            title="Turn Conversations Into"
            highlight="Outcomes"
            layout="center"
            type="image"
            :imageSrc="outcomeImage"
            class="w-full h-auto lg:h-[550px] py-10 md:py-20"
          />

          <div class="mt-10 md:mt-80 mb-10 md:mb-60 relative overflow-hidden">
            <img
              src="assets/svgs/instantlyBanner.svg"
              alt="quickBannar"
              class="hidden lg:block absolute mt-30 pl-120"
            />
            <div class="pt-0 md:pt-50">
              <ImageWithContent
                title="Your Favorite Replies, On"
                highlight="Standby"
                description="No more typing the same answers again and again. With Quick Replies, respond instantly, consistently, and with one click."
                size="m"
                type="image"
                class="px-4 md:px-0"
                :imageSrc="chatStandby"
                imageAlt="Sociair Call Page Module"
                imageClass="w-full max-w-full lg:max-w-none h-auto lg:h-[574px] object-contain ml-auto mr-0 lg:-mr-32 xl:-mr-40"
                buttonLabel="Try it Call"
                buttonTo="/"
                :textWrapperClass="'w-full md:!w-[200px] text-center md:text-left'"
              />
            </div>
          </div>

          <div class="gap-10 py-10 md:py-20">
            <div class="flex justify-center items-center">
              <img
                src="assets/img/ChatAi.png"
                alt="Never miss Call"
                class="w-full max-w-[400px] md:w-[976px]"
              />
            </div>
            <CallToActionText
              title="Your AI Assistant That Never"
              highlight="Misses"
              titleSuffix="A"
              highlightSuffix="Call"
              layout="center"
              class="mt-6 md:mt-10"
            />
            <div class="flex items-center justify-center mt-6 md:mt-10 gap-3">
              <NuxtLink to="https://play.google.com/store/apps/details?id=com.onewinme.sociair&pcampaignid=web_share" class="flex items-center space-x-2">
                <img
                  src="/assets/svgs/google-play.svg"
                  alt="Sociair Logo"
                  class="h-[40px] md:h-[48px] flex items-center"
                />
              </NuxtLink>
              <NuxtLink to="" class="flex items-center space-x-2">
                <img
                  src="/assets/svgs/app-store.svg"
                  alt="Sociair Logo"
                  class="h-[40px] md:h-[48px]"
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
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CallToActionText from "~/components/CallToActionText.vue";
import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
import Grid from "~/components/Grid.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";
import DashboardIcon from "~/components/modules/DashboardIcon.vue";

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
import outcomeImage from "/assets/img/conversation-into-outcome.png";

// Reactive data for tab functionality
const activeTab = ref('messages');

const tabs = [
  {
    id: 'messages',
    title: 'Messages',
    icon: messageIconBold
  },
  {
    id: 'comments',
    title: 'Comments',
    icon: commentIcon
  }
];

const commentPosts = [
  {
    imageSrc: search,
    title: "Advanced Comment Search",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: chatInterface,
    title: "Comment Threading",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: multiTab,
    title: "Comment Notifications",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: setting,
    title: "Comment Management",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
];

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
    tabId: 'messages',
    bgColor: "bg-[#F0F8FE]",
    activeBgColor: "bg-blue-50"
  },
  {
    imageSrc: commentIcon,
    title: "Comments",
    tabId: 'comments',
    bgColor: "bg-white",
    activeBgColor: "bg-blue-50"
  },
];
</script>