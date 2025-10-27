<template>
  <div class="bg-[#FBFCFE] overflow-hidden">
    <ImageWithContent
      title="All Your"
      highlight="Social Media"
      titleSuffix=", In One Place"
      description="Link multiple accounts, reply to every message, and post everywhere at once, save time while staying connected."
      size="lg"
      type="image"
      :imageSrc="socialHero"
      imageAlt="Sociair Call Page Module"
      imageClass="w-full h-full -mr-10 lg:-mr-30 xl:-mr-60"
      buttonLabel="Book a free trial"
      buttonTo=""
      @button-click="openRegisterModal"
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
        highlight="Simplify"
        titleSuffix="Social Media Management"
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

    <!-- <VideoWithTitle
      title="More"
      highlight="Social"
      titleSuffix=", Less"
      highlightSuffix="Effort"
      layout="center"
      type="image"
      :imageSrc="socialEffort"
    /> -->

    <section>
      <div>
        <ImageWithContent
          title="No Any"
          highlight="Customer"
          titleSuffix="Messages"
          highlightSuffix="Left"
          titleSuffix2="Behind"
          description="Reply to messages, comments, and DMs across all your connected social profiles all organized in one simple, easy-to-use inbox."
          size="m"
          type="image"
          :imageSrc="socialMessage"
          imageAlt="Sociair Call Page Module"
          imageClass="-mr-20 lg:-mr-60 xl:-mr-72 scale-120 py-18"
          buttonLabel="Try It Now"
          buttonTo=""
          @button-click="openRegisterModal"
        />
      </div>
    </section>

    <VideoWithTitle
      title="All Your"
      highlight="Profiles"
      titleSuffix="One"
      highlightSuffix="Dashboard"
      layout="center"
      type="image"
      :imageSrc="socialDashboard"
    />
    <section>
      <div class="gap-0 relative">
        <ImageWithContent
          layout="reverse"
          title="Post Everywhere,"
          highlight="Instantly"
          description="Create your content once and share it instantly across all your connected platforms — no more repeating the same work again and again."
          size="m"
          type="image"
          :imageSrc="socialInstant"
          imageAlt="Sociair Call Page Module"
          imageClass="-ml-20 lg:-ml-60 xl:-ml-72 object-cover scale-130 py-18"
          buttonLabel="Try It Now"
          buttonTo=""
          @button-click="openRegisterModal"
        />
      </div>
    </section>
    <div>
      <GetStartedSection />
    </div>
    <BaseAuthModal
      :visible="showRegisterModal"
      initial-modal="register"
      @close="closeRegisterModal"
    />
  </div>
</template>

<script setup lang="ts">
import CallToActionText from "~/components/CallToActionText.vue";

import socialHero from "/assets/img/socialHero.png";
// import socialEffort from "/assets/img/socialEffort.png";
import socialMessage from "/assets/img/socialMessage.png";
import socialDashboard from "/assets/img/socialDashboard.png";
import socialInstant from "/assets/img/socialInstant.png";

import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
// import videoSrc from "@/assets/videos/testvideo.mp4";
// import play_video from "@/assets/svgs/play_video.svg";
import Grid from "~/components/Grid.vue";

import sales from "/assets/svgs/modulesIcon/sales.svg";
import supplier from "/assets/svgs/modulesIcon/supplier.svg";
import customer from "/assets/svgs/modulesIcon/customer.svg";
import tools from "/assets/svgs/modulesIcon/tools.svg";
import report from "/assets/svgs/modulesIcon/report.svg";
import tax from "/assets/svgs/modulesIcon/tax.svg";

import GetStartedSection from "~/components/GetStartedSection.vue";
import BaseAuthModal from "~/components/modals/BaseAuthModal.vue";

const posts = [
  {
    imageSrc: sales,
    title: "Sales and Invoicing",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: supplier,
    title: "Purchase and Suppliers",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: customer,
    title: "Customer and Supplier Management",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: tools,
    title: "Core Accounting Tools",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: report,
    title: "Financial Reports",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: tax,
    title: "Banking and Taxes",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
];

const showRegisterModal = ref(false);

const openRegisterModal = () => {
  showRegisterModal.value = true;
};

const closeRegisterModal = () => {
  showRegisterModal.value = false;
};
</script>
