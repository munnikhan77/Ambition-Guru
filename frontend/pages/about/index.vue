<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 items-center py-10 px-20">
    <div class="max-w-[518px] text-center lg:text-left flex flex-col gap-6">
      <h1
        class="font-semibold text-[48px] sm:text-[40px] lg:text-[48px] leading-[130%] font-sans"
      >
        Smarter Works, One
        <span class="text-[#E77619]">Insight</span>
        At A Time
      </h1>
      <p class="text-[#73849B] text-base leading-relaxed">
        Sociair brings every interaction, insight, and automation into one
        powerful platform — built to scale with your business, driven by
        simplicity and intelligence.
      </p>

      <div class="flex justify-center lg:justify-start">
        <UButton
          to="/"
          label="Start Your Journey"
          class="bg-[#2374E1] px-[32px] py-[12px] text-white rounded-full w-fit"
        />
      </div>
    </div>
    <img
      src="/assets/img/aboutUs.png"
      alt="about us image"
      class="w-[655px] h-[515px] object-cover"
    />
  </div>

  <!-- WHAT WE ARE -->
  <div class="grid grid-cols-1 lg:grid-cols-2 items-center py-10 px-20 gap-20">
    <img
      src="/assets/img/aboutUs2.png"
      alt="about us image"
      class="w-[600px] h-[394px] rounded-[20px] object-cover"
    />
    <div class="max-w-[490px] text-center lg:text-left flex flex-col gap-6">
      <h1
        class="font-semibold text-[36px] sm:text-[36px] lg:text-[36px] leading-[130%] font-sans"
      >
        <span class="text-[#E77619]">What</span>
        We Are
      </h1>
      <p class="text-[#73849B] text-base leading-relaxed">
        Sociair is more than just a CRM — it’s a complete business operating
        system. From customer engagement and communication to e-commerce and
        analytics, we bring everything together in one intelligent, intuitive
        platform.
        <br />
        <br />
        Our mission is simple: to empower growing businesses with the tools they
        need to work smarter, move faster, and scale seamlessly.
      </p>

      <div class="flex justify-center lg:justify-start">
        <UButton
          to="/"
          label="Explore Our Platform"
          class="bg-[#2374E1] px-[32px] py-[12px] text-white rounded-full w-fit"
        />
      </div>
    </div>
  </div>

  <!-- OUR VALUES -->
  <div class="items-center py-20 px-20 gap-20">
    <h2 class="text-center text-[36px] md:text-3xl font-semibold font-ibm mb-4">
      Our <span class="text-[#E77619]">Values</span>
    </h2>
    <div class="grid grid-cols-[40%_60%] lg:grid-cols-2 items-center gap-20">
      <div class="w-[544px] h-[360px] flex flex-col gap-4">
        <div class="flex gap-4">
          <div
            class="w-[260px] h-[192px] rounded-[32px] border border-[#DEEAFB] px-5 py-5"
          >
            <div class="flex gap-2 mb-4">
              <img
                src="/assets/svgs/blocked-stroke-rounded 1.svg"
                alt="blocked image"
                class="w-[32px] h-[32px] object-cover"
              />
              <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">
                Trust
              </h3>
            </div>
            <div class="text-[#73849B] flex-grow text-[16px]">
              At Sociair, we treat customer data with care, ensure transparency
              in every touchpoint.
            </div>
          </div>
          <div
            class="w-[260px] h-[192px] rounded-[32px] border border-[#DEEAFB] px-5 py-5"
          >
            <div class="flex gap-2 mb-4">
              <img
                src="/assets/svgs/sparkles-stroke-rounded 1.png"
                alt="sparkles image"
                class="w-[32px] h-[32px] object-cover"
              />
              <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">
                Value
              </h3>
            </div>
            <div class="text-[#73849B] flex-grow text-[16px]">
              We design products that solve real problems, save time, and create
              measurable impact.
            </div>
          </div>
        </div>
        <div
          class="w-full h-[144px] rounded-[32px] border border-[#DEEAFB] px-5 py-5"
        >
          <div class="flex gap-2 mb-4">
            <img
              src="/assets/svgs/customer-support-stroke-rounded 1.png"
              alt="customer support image"
              class="w-[32px] h-[32px] object-cover"
            />
            <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">
              Support
            </h3>
          </div>
          <div class="text-[#73849B] flex-grow text-[16px]">
            Support at Sociair goes beyond ticket resolution — it’s about
            listening actively, responding with empathy.
          </div>
        </div>
      </div>
      <img
        src="/assets/img/OurValues.png"
        alt="our values image"
        class="w-[580px] object-cover"
      />
    </div>
  </div>

  <!-- WATCH A DEMO -->
  <div class="max-w-[1400px] mx-auto py-10 px-20">
    <h2 class="text-center text-[36px] md:text-3xl font-semibold font-ibm">
      How It <span class="text-[#E77619]">Works</span>, Watch A
      <span class="text-[#E77619]">Demo</span>
    </h2>
    <div
      class="relative w-[1200px] mx-auto rounded-[42px] overflow-hidden mt-10"
    >
      <video
        ref="videoRef"
        :src="videoSrc"
        :controls="hasStarted"
        class="w-full rounded-[18px]"
        preload="metadata"
        type="video/mp4"
      ></video>

      <div
        v-if="!hasStarted"
        class="absolute inset-0 flex items-center justify-center bg-black/10 cursor-pointer"
        @click="playVideo"
      >
        <img :src="play_video" alt="Play" class="h-[48px]" />
      </div>
    </div>
  </div>

  <!-- SYSTEM BEHIND SUCCESS -->
  <div class="grid grid-cols-[60%_40%] items-center py-20 px-20">
    <div class="max-w-[518px] text-center lg:text-left flex flex-col gap-6">
      <h1
        class="font-semibold text-[36px] sm:text-[36px] lg:text-[36px] leading-[130%] font-sans"
      >
        The System Behind Your <span class="text-[#E77619]"><br />Success</span>
      </h1>
      <p class="text-[#73849B] text-base leading-relaxed">
        All your business essentials — from customer chats to reports — come
        together in one connected platform. Sociair makes every tool work
        smarter, together.
      </p>

      <div class="flex justify-center lg:justify-start">
        <UButton
          to="/"
          label="Discover The Platform"
          class="bg-[#2374E1] px-[32px] py-[12px] text-white rounded-full w-fit"
        />
      </div>
    </div>
    <img
      src="/assets/img/Group.png"
      alt="Group image"
      class="w-[500px] h-[468px] object-cover"
    />
  </div>

  <!-- GET STARTED -->
  <GetStartedSection />
</template>

<script setup lang="ts">
import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "~/assets/svgs/play_video.svg";
import GetStartedSection from "~/components/home/GetStartedSection.vue";

const videoRef = ref<HTMLVideoElement | null>(null);
const hasStarted = ref(false);

const playVideo = () => {
  hasStarted.value = true;
  videoRef.value?.play();
};
</script>
