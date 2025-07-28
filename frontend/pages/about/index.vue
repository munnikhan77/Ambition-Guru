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
        imageClass="w-[651px] h-[514px] object-cover "
        :imageSrc="aboutUs"
        imageAlt="about us image"
        buttonLabel="Start Your Journey"
        buttonTo="/"
      />
    </div>

    <!-- WHAT WE ARE -->
    <div>
      <ImageWithContent
        layout="reverse"
        title=""
        highlight="What"
        titleSuffix="We Are"
        description="Sociair is more than just a CRM — it’s a complete business operating
        system. From customer engagement and communication to e-commerce and
        analytics, we bring everything together in one intelligent, intuitive
        platform."
        description2="Our mission is simple: to empower growing businesses with the tools they
        need to work smarter, move faster, and scale seamlessly."
        type="image"
        imageClass="w-[600px] h-[394px] rounded-[20px] object-cover"
        :imageSrc="whatWeAre"
        imageAlt="what we are image"
        buttonLabel="Explore Our Platform"
        buttonTo="/"
      />
    </div>
    <!-- OUR VALUES -->
    <div class="items-center py-20 px-30 gap-20">
      <CallToActionText
        title="Our"
        highlight="Values"
        layout="center"
        titleClass="mb-10"
      />
      <GridSection />
    </div>

    <!-- WATCH A DEMO -->
    <VideoWithTitle
      title="How It"
      highlight="Works"
      titleSuffix=", Watch A"
      highlightSuffix="Demo"
      layout="center"
      :videoSrc="videoSrc"
      :playIcon="play_video"
    />

    <!-- SYSTEM BEHIND SUCCESS -->
    <ImageWithContent
      title="The System Behind Your"
      highlight="Success"
      description="All your business essentials — from customer chats to reports — come together in one connected platform. Sociair makes every tool work smarter, together."
      type="image"
      imageClass="w-[500px] h-[468px] "
      :imageSrc="SystemBehindSuccess"
      imageAlt="what we are image"
      buttonLabel="Discover the Platform"
      buttonTo="/"
    />

    <!-- GET STARTED -->
    <GetStartedSection />
  </div>
</template>

<script setup lang="ts">
import VideoWithTitle from "~/components/home/VideoWithTitle.vue";
import ImageWithContent from "~/components/home/ImageWithContent.vue";
import CallToActionText from "~/components/home/CallToActionText.vue";
import GetStartedSection from "~/components/home/GetStartedSection.vue";

import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";

import aboutUs from "assets/svgs/aboutUs.svg";
import whatWeAre from "/assets/img/aboutUs2.png";
import SystemBehindSuccess from "/assets/img/Group.png";
import GridSection from "./gridSection.vue";
</script>
