<template>
  <!-- <div class="flex flex-col items-center justify-center">
    <div>
      <CallToActionText
        title="Discover the"
        highlight="Power"
        title-suffix2="of Each Module"
        size="m"
        layout="left"
        class="z-10 items-center"
      />
      <div class="pt-10">
        <img :src="PowerOfModuleImage" alt="PowerOfModuleImage" />
      </div>
    </div>
  </div> -->

  <VideoWithTitle
    title="Discover the"
    highlight="Power"
    titleSuffix="of Each Module"
    layout="center"
    :videoSrc="videoSrc"
    :playIcon="play_video"
  />
</template>

<script setup lang="ts">
// import CallToActionText from "../CallToActionText.vue";
// import PowerOfModuleImage from "/assets/img/power-of-module.svg";
import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";


</script>
