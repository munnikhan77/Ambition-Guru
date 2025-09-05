<template>
  <div class="bg-[#FBFCFE] overflow-hidden">
    <div
      class="gap-2 px-4 lg:px-8"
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
    >
      <ImageWithContent
        title="Sell"
        highlight="Faster,"
        titleSuffix="Get Paid"
        highlightSuffix="Quicker"
        description="Sociair Discover expert tips, success stories, product updates, and real-world strategies — all designed to help you streamline business and scale smarter."
        descriptionClass="w-full max-w-lg"
        size="lg"
        type="image"
        :imageSrc="ecommerceHero"
        imageAlt="Sociair Call Page Module"
        imageClass="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-cover mx-auto scale-140 -mr-10 md:-mr-20 lg:-mr-30 py-18"
        buttonLabel="Book a Free Trial"
        buttonTo=""
        @button-click="openRegisterModal"
      />
    </div>

    <div
      class="web-container py-20 px-4 lg:px-8"
      style="
        background: linear-gradient(
          1.7deg,
          rgba(254, 248, 243, 0.2) 44.34%,
          rgba(254, 248, 243, 0.9) 119.44%
        );
      "
    >
      <CallToActionText
        title="Features That Help You Sell More"
        highlight="Effortlessly"
        layout="center"
      />
      <div
        class="grid grid-cols-1 grid-rows-2 sm:grid-cols-2 lg:grid-cols-3 items-center py-10 px-4 sm:px-8 lg:px-16 xl:px-30 gap-6 lg:gap-8"
      >
        <Grid
          v-for="(post, i) in posts"
          :key="i"
          :imageSrc="post.imageSrc"
          :title="post.title"
          :borderColor="post.borderColor"
          :iconshadowClass="post.iconshadowClass"
          type="icon"
        />
      </div>
    </div>

    <div>
      <ImageWithContent
        layout="reverse"
        title="Ecommerce, No Code, No "
        highlight="Hassle"
        description="Launch and manage your online store without writing a single line of code. From inventory to checkout, our all-in-one module lets you sell anywhere with everything you need built right in."
        type="image"
        imageClass="object-cover -ml-20 lg:-ml-80 scale-120 my-18"
        :imageSrc="ecommerceHazzle"
        imageAlt="ecommerce hazzle"
        buttonLabel="Create Your Website"
        buttonTo=""
        @button-click="openRegisterModal"
      />
    </div>

    <VideoWithTitle
      title="See How Easy "
      highlight="Easy"
      titleSuffix="It Is to Launch a Store in"
      highlightSuffix="Sociair"
      class="py-20 w-full px-4 lg:px-8"
      layout="center"
      type="image"
      :imageSrc="storeSetupImage"
      :playIcon="play_video"
    />

    <div>
      <ImageWithContent
        title="Built for Business"
        highlight="Owners"
        titleSuffix=", Designed for Growth"
        description="Discover powerful features that help you build, manage, and grow your business — all from one smart dashboard. Everything you need, nothing you don't."
        type="image"
        :imageSrc="builtBusiness"
        Class="grid grid-cols-1 lg:grid-cols-2 items-center py-10 lg:py-20 gap-8 lg:gap-12"
        imageClass="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-cover mx-auto"
        imageAlt="Sociair Call Page Mobile"
        buttonLabel="Start Selling Now"
        buttonTo=""
        @button-click="openRegisterModal"
      />
    </div>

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
import ecommerceHero from "/assets/img/ecommerce.png";
// import mobile from "/assets/svgs/mobile.svg";
import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
// import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";
import Grid from "~/components/Grid.vue";

import inventory from "/assets/svgs/modulesIcon/inventory.svg";
import checkout from "/assets/svgs/modulesIcon/checkout.svg";
import channel from "/assets/svgs/modulesIcon/channel.svg";
import orderTrack from "/assets/svgs/modulesIcon/orderTrack.svg";
import analytics from "/assets/svgs/modulesIcon/analytics.svg";
import mobileIcon from "/assets/svgs/modulesIcon/mobile.svg";
import storeSetupImage from "/assets/img/store-setup-image.png";

// import CallLogging from "/assets/img/CallLogging.png";
import ecommerceHazzle from "assets/img/ecommerceHazzle.png";
import builtBusiness from "assets/img/builtBusiness.png";

import BaseAuthModal from "~/components/modals/BaseAuthModal.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";

const posts = [
  {
    imageSrc: inventory,
    title: "Inventory Made Easy",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: checkout,
    title: "Smooth Checkout",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: channel,
    title: "Multi-Channel Ready",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: orderTrack,
    title: "Order Tracking",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: analytics,
    title: "Analytics Dashboard",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: mobileIcon,
    title: "Mobile Selling",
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
