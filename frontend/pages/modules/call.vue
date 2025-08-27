<template>
  <div class="bg-[#FBFCFE]">
    <ImageWithContent
      title="Where Conversations Become"
      highlight="Action"
      description="Transform every customer interaction into a meaningful record — with smart call logging, real-time insights, and seamless CRM linking, all in one powerful module."
      size="lg"
      type="image"
      :imageSrc="moduleHero"
      imageAlt="Sociair Call Page Module"
      imageClass=" h-[527px]"
      buttonLabel="Try Sociair Call"
      buttonTo="/"
      style="
        background: linear-gradient(
          180.42deg,
          rgba(240, 248, 254, 0.04) -20.35%,
          rgba(240, 248, 254, 0.25) -4.93%,
          rgba(240, 248, 254, 0.35) 5.97%,
          rgba(254, 248, 243, 0.8) 70.36%,
          rgba(254, 248, 243, 0.6) 100.34%
        );
      "
    />
    <VideoWithTitle
      type="image"
      title="Turn Conversations Into"
      highlight="Outcomes"
      layout="center"
      :imageSrc="titleWithImage"
      :playIcon="play_video"
      style="
        background: linear-gradient(
          1.7deg,
          rgba(254, 248, 243, 0.2) 44.34%,
          rgba(254, 248, 243, 0.9) 119.44%
        );
      "
    />
    <ImageWithContent
      title="Smart Calling Made"
      highlight="Seamless"
      description="Say goodbye to third-party tools with Sociair’s powerful built-in phone system, you can make and receive calls directly from your dashboard. "
      type="image"
      :imageSrc="mobile"
      imageClass="w-full h-full"
      imageAlt="Sociair Call Page Mobile"
      buttonLabel="Start A Call Now"
      buttonTo="/"
    />
    <div class="py-10 md:py-20 web-container">
      <CallToActionText
        highlight="Everything"
        titleSuffix="You Need In A Call"
        layout="center"
        class="mb-6 md:mb-8"
      />
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center py-6 md:py-10 px-4 md:px-30 gap-4 md:gap-8"
      >
        <Grid
          v-for="(post, i) in posts"
          :key="i"
          :imageSrc="post.imageSrc"
          :title="post.title"
          :description="post.description"
          :borderColor="post.borderColor"
          :iconshadowClass="post.iconshadowClass"
          class="w-full max-w-[320px] mx-auto md:mx-0"
          type="icon"
        />
      </div>
    </div>

    <img
      src="assets/svgs/effortlesslyBanner.svg"
      alt="quickBannar"
      class="absolute mt-45 pl-98 z-10"
    />
    <section>
      <div class="gap-0 relative overflow-hidden">
        <ImageWithContent
          title="Effortless Call"
          highlight="Logging"
          titleSuffix=", Built Right In"
          description="Automatically capture every call with key details, notes, and context — no manual input required. Stay organized, every time you connect."
          size="m"
          type="image"
          :imageSrc="CallLogging"
          imageAlt="Sociair Call Page Module"
          imageClass=" w-[756px] h-[576px] ml-auto -mr-40"
          buttonLabel="Try Logging Call"
          buttonTo="/"
        />
      </div>
    </section>

    <div class="gap-10 px-30 py-20">
      <img
        src="assets/img/NeverMissCall.png"
        alt="Never miss Call"
        class="w-[700px] mx-auto mt-10"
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
    <div>
      <GetStartedSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import CallToActionText from "~/components/CallToActionText.vue";

import moduleHero from "/assets/img/moduleHero.png";
import mobile from "/assets/img/mobiles.png";
import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
// import videoSrc from "@/assets/videos/testvideo.mp4";
import titleWithImage from "/assets/img/conversation-into-outcome.png";
import play_video from "@/assets/svgs/play_video.svg";
import Grid from "~/components/Grid.vue";

import callIcon from "/assets/svgs/modulesIcon/bluebgCall.svg";
import pinktagIcon from "/assets/svgs/modulesIcon/pinkTag.svg";
import orangetagIcon from "/assets/svgs/modulesIcon/orangeTag.svg";

import CallLogging from "/assets/img/CallLogging.png";
import GetStartedSection from "~/components/GetStartedSection.vue";

const posts = [
  {
    imageSrc: callIcon,
    title: "Log Calls Effortlessly",
    description:
      "Automatically capture every call with key details like contact, time, and duration. No more manual entry — just pure productivity.",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: pinktagIcon,
    title: "Tags Contact In Real Time",
    description:
      "Automatically capture every call with key details like contact, time, and duration. No more manual entry — just pure productivity.",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: orangetagIcon,
    title: "Create Follow-Ups Instantly",
    description:
      "Automatically capture every call with key details like contact, time, and duration. No more manual entry — just pure productivity.",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
];
</script>
