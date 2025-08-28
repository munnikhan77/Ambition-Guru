<template>
  <div class="bg-[#FBFCFE] overflow-hidden">
    <ImageWithContent
      title="All Your People, One Simple"
      highlight="System"
      description="From attendance to training, Sociair HR adapts to your workflow — so your team stays in sync and supported, every step of the way."
      size="lg"
      type="image"
      :imageSrc="hrsHero"
      imageAlt="Sociair Call Page Module"
      imageClass="-mr-8 lg:-mr-30 xl:-mr-48 lg:scale-110"
      buttonLabel="Book a free trial"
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

    <div
      class="py-20 web-container"
      style="
        background: linear-gradient(
          1.7deg,
          rgba(254, 248, 243, 0.2) 44.34%,
          rgba(254, 248, 243, 0.9) 119.44%
        );
      "
    >
      <CallToActionText
        title="Smart Tools For A"
        highlight="Smoother"
        titleSuffix2="Workday"
        layout="center"
      />
      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center py-10 px-4 md:px-30 gap-4 md:gap-8"
      >
        <Grid
          v-for="(post, i) in posts"
          :key="i"
          :imageSrc="post.imageSrc"
          :title="post.title"
          :borderColor="post.borderColor"
          :iconshadowClass="post.iconshadowClass"
          class="w-full max-w-[320px] mx-auto"
          type="icon"
        />
      </div>
    </div>

    <VideoWithTitle
      title="See How HR Gets"
      highlight="Smarter"
      layout="center"
      type="image"
      :imageSrc="hrsSmart"
    />

    <img
      src="assets/svgs/effortlesslyBanner.svg"
      alt="quickBannar"
      class="hidden lg:block absolute mt-60 pl-80 z-10"
    />
    <section>
      <div class="gap-0 relative">
        <ImageWithContent
          title="Track"
          highlight="Worklogs"
          titleSuffix=", Stay Informed"
          description="Supervisors can easily track and review their team’s daily work updates, progress, and activities — all in one place."
          size="m"
          type="image"
          :imageSrc="worklogs"
          imageAlt="Sociair Call Page Module"
          imageClass="w-full h-full -mr-10 md-mr-30 lg:-mr-60 scale-110 lg:my-10"
          buttonLabel="Try It Now"
          buttonTo="/"
        />
      </div>
    </section>

    <VideoWithTitle
      title="Never Miss A"
      highlight="Checkout"
      titleSuffix="or Leave"
      highlightSuffix="Request"
      titleSuffix2="Again"
      layout="center"
      type="image"
      :imageSrc="hrsCheckout"
    />

    <div>
      <GetStartedSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import CallToActionText from "~/components/CallToActionText.vue";

import hrsHero from "/assets/img/hrsHero.png";
import hrsSmart from "/assets/img/hrsSmart.png";
import hrsCheckout from "/assets/img/hrsCheckout.png";

import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";
import Grid from "~/components/Grid.vue";

import inventory from "/assets/svgs/modulesIcon/inventory.svg";
import checkout from "/assets/svgs/modulesIcon/checkout.svg";
import channel from "/assets/svgs/modulesIcon/channel.svg";
import orderTrack from "/assets/svgs/modulesIcon/orderTrack.svg";
import analytics from "/assets/svgs/modulesIcon/analytics.svg";
import mobileIcon from "/assets/svgs/modulesIcon/mobile.svg";

import worklogs from "/assets/img/hrsWorklogs.png";
import GetStartedSection from "~/components/GetStartedSection.vue";

const posts = [
  {
    imageSrc: inventory,
    title: "Daily Working",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: checkout,
    title: "Leave Management",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: channel,
    title: "Late Arrival Info",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: orderTrack,
    title: "Attendance Tracking",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: analytics,
    title: "Missing Checkouts",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: mobileIcon,
    title: "Holiday Calendar",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
];
</script>
