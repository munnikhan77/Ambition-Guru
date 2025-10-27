<template>
  <div
    class="flex flex-col items-center justify-center py-12 md:py-16 lg:py-20"
  >
    <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <CallToActionText
        title="Discover the"
        highlight="Power"
        title-suffix2="of Each Module"
        size="m"
        layout="left"
        class="z-10 items-center"
      />
      <div class="pt-6 sm:pt-4 md:pt-6 lg:pt-8">
        <img
          :src="PowerOfModuleImage"
          alt="PowerOfModuleImage"
          class="w-full h-auto object-contain px-4 sm:px-8 md:px-16 lg:px-6"
        />
      </div>
    </div>
  </div>

  <!-- <VideoWithTitle
    title="Discover the"
    highlight="Power"
    titleSuffix="of Each Module"
    layout="center"
    :videoSrc="videoSrc"
    :playIcon="play_video"
  /> -->
</template>

<script setup lang="ts">
// import CallToActionText from "../CallToActionText.vue";
import PowerOfModuleImage from "/assets/img/power-of-module.png";
// import videoSrc from "@/assets/videos/testvideo.mp4";
// import play_video from "@/assets/svgs/play_video.svg";
</script>
