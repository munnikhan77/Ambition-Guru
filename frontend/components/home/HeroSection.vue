<template>
  <section>
    <div class="bg-[#FBFCFE] py-10 px-20 rounded-[80px]">
      <div class="flex flex-col items-center gap-6">
        <h3 class="D3">
          <GradientTextWrapper text="Super App" />
          <span class="text-[#444444]"> For Your Businesses </span>
        </h3>

        <p class="P3 text-[#73849B] max-w-xl text-center">
          Sociair gives you all the tools — CRM, communication, support, sales,
          and e-commerce — fully integrated in a single, modular platform.
        </p>

        <UButton
          to="/"
          label="Start a Free Trial"
          class="bg-[#2374E1] px-8 py-3 text-[#F0F8FE] rounded-[100px]"
        />
      </div>

      <div class="relative w-full mx-auto rounded-[18px] overflow-hidden mt-10">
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
  </section>
</template>

<script setup lang="ts">
import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "~/assets/svgs/play_video.svg";

const videoRef = ref<HTMLVideoElement | null>(null);
const hasStarted = ref(false);

const playVideo = () => {
  hasStarted.value = true;
  videoRef.value?.play();
};
</script>
