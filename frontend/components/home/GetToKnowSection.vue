<template>
  <section>
    <div class="grid grid-cols-2 items-center gap-[110px] py-[60px]">
      <div class="relative w-full max-w-3xl mx-auto rounded-lg overflow-hidden">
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

      <div class="inline-flex flex-col gap-8">
        <h4 class="H2 text-[#2E353E] text-left">
          Get To Know
          <em class="not-italic text-[#E77619]"> Sociair </em>
        </h4>

        <div class="P3 text-[#73849B] text-left">
          <p>
            Sociair is more than just a CRM — it’s a complete business operating
            system. From customer engagement and communication to e-commerce and
            analytics, we bring everything together in one intelligent,
            intuitive platform.
          </p>

          <p class="pt-4">
            Our mission is simple: to empower growing businesses with the tools
            they need to work smarter, move faster, and scale seamlessly.
          </p>
        </div>

        <UButton
          to="/"
          label="Learn More"
          class="bg-[#F0F8FE] px-[32px] py-[12px] text-[#2374E1] rounded-[100px] self-start"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "~/assets/svgs/play_video.svg";

const videoRef = ref<HTMLVideoElement | null>(null);
const hasStarted = ref(false);

const playVideo = () => {
  hasStarted.value = true;
  videoRef.value?.play();
};
</script>
