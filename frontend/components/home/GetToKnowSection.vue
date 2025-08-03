<template>
  <section>
    <div
      class="grid grid-cols-1 lg:grid-cols-2 items-center py-10 px-20 gap-20"
    >
      <div
        class="relative w-full max-w-3xl mx-auto rounded-[18px] overflow-hidden"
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

      <div class="inline-flex flex-col gap-8">
        <CallToActionText
          title="Get To Know"
          highlight="Sociair"
          description=" Sociair is more than just a CRM — it’s a complete business operating
            system. From customer engagement and communication to e-commerce and
            analytics, we bring everything together in one intelligent,
            intuitive platform."
          description2=" Our mission is simple: to empower growing businesses with the tools
            they need to work smarter, move faster, and scale seamlessly."
        />
        <UiButton to="/" label="Learn More" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "~/assets/svgs/play_video.svg";
import UiButton from "./UiButton.vue";
import CallToActionText from "./CallToActionText.vue";

const videoRef = ref<HTMLVideoElement | null>(null);
const hasStarted = ref(false);

const playVideo = () => {
  hasStarted.value = true;
  videoRef.value?.play();
};
</script>
