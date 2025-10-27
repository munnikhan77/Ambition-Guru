<template>
  <div class="bg-[#FBFCFE]">
    <div class="gap-0 relative">
      <ImageWithContent
        title="Smarter Works, One"
        highlight="Insight"
        titleSuffix="At A Time"
        size="lg"
        description="Sociair brings every interaction, insight, and automation into one
        powerful platform — built to scale with your business, driven by
        simplicity and intelligence."
        type="image"
        imageClass="w-full h-full object-cover scale-110"
        :imageSrc="aboutUs"
        imageAlt="about us image"
        buttonLabel="Start Your Journey"
        buttonTo=""
        @button-click="openRegisterModal"
      />
    </div>

    <!-- WHAT WE ARE -->
    <div>
      <ImageWithContent
        layout="reverse"
        highlight="What"
        titleSuffix="We Are"
        description="Sociair is more than just a CRM — it’s a complete business operating
        system. From customer engagement and communication to e-commerce and
        analytics, we bring everything together in one intelligent, intuitive
        platform."
        description2="Our mission is simple: to empower growing businesses with the tools they
        need to work smarter, move faster, and scale seamlessly."
        type="image"
        imageClass="w-full h-full rounded-[20px] object-cover"
        :imageSrc="whatWeAre"
        imageAlt="what we are image"
        buttonLabel="Explore Our Platform"
        buttonTo=""
        @button-click="openRegisterModal"
      />
    </div>
    <!-- OUR VALUES -->
    <div class="web-container items-center py-20 px-30 gap-20">
      <CallToActionText
        title="Our"
        highlight="Values"
        layout="center"
        titleClass="mb-10"
      />
      <GridSection />
    </div>

    <!-- WATCH A DEMO -->
    <!-- <VideoWithTitle
      title="How It"
      highlight="Works"
      titleSuffix=", Watch A"
      highlightSuffix="Demo"
      layout="center"
      :videoSrc="videoSrc"
      :playIcon="play_video"
    /> -->
        <VideoWithTitle
      type="image"
      title="Work, Shop, Connect, and Manage All With "
      highlight="Sociair."
      layout="center"
      :imageSrc="workShopConnect"
    />

    <!-- SYSTEM BEHIND SUCCESS -->
    <ImageWithContent
      title="The System Behind Your"
      highlight="Success"
      description="All your business essentials — from customer chats to reports — come together in one connected platform. Sociair makes every tool work smarter, together."
      type="image"
      imageClass="w-full h-full"
      :imageSrc="SystemBehindSuccess"
      imageAlt="what we are image"
      buttonLabel="Discover the Platform"
      buttonTo=""
      @button-click="openRegisterModal"
    />

    <!-- GET STARTED -->
    <GetStartedSection />
    <BaseAuthModal :visible="showRegisterModal" :initial-modal="'register'" @close="closeRegisterModal" />
  </div>
</template>

<script setup lang="ts">
import VideoWithTitle from "~/components/VideoWithTitle.vue";
import ImageWithContent from "~/components/ImageWithContent.vue";
import CallToActionText from "~/components/CallToActionText.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";

// import videoSrc from "@/assets/videos/testvideo.mp4";
// import play_video from "@/assets/svgs/play_video.svg";
import workShopConnect from "assets/img/work-shop-connect.png";

import aboutUs from "assets/img/aboutUs.png";
import whatWeAre from "/assets/img/aboutUs2.png";
import SystemBehindSuccess from "/assets/img/Group.png";
import GridSection from "./gridSection.vue";
import BaseAuthModal from "~/components/modals/BaseAuthModal.vue";

const showRegisterModal = ref(false);

const openRegisterModal = () => {
  showRegisterModal.value = true;
};

const closeRegisterModal = () => {
  showRegisterModal.value = false;
};
</script>
