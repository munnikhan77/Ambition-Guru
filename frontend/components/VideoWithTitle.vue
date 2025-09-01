<template>
  <div :class="class">
    <!-- Title Section -->
    <CallToActionText
      :title="title"
      :highlight="highlight"
      :titleSuffix="titleSuffix"
      :highlightSuffix="highlightSuffix"
      :titleSuffix2="titleSuffix2"
      :layout="layout"
    />

    <!-- Video Section -->
    <!-- <div :class="[videoClass]">
      <video
        ref="videoRef"
        :src="videoSrc"
        :controls="hasStarted"
        class="w-full rounded-lg sm:rounded-xl md:rounded-2xl"
        preload="metadata"
        type="video/mp4"
        muted
      ></video>

      <div v-if="!hasStarted" :class="[playClass]" @click="playVideo">
        <img :src="playIcon" alt="Play" class="h-12 sm:h-14 md:h-16" />
      </div>
    </div> -->

    <div
      v-if="type === 'video'"
      class="relative w-full max-w-[1200px] mx-auto rounded-[42px] overflow-hidden mt-8"
    >
      <video
        ref="videoRef"
        :src="videoSrc"
        :controls="hasStarted"
        class="w-full rounded-lg sm:rounded-xl md:rounded-2xl"
        preload="metadata"
        type="video/mp4"
        muted
      ></video>

      <div v-if="!hasStarted" :class="[playClass]" @click="playVideo">
        <img :src="playIcon" alt="Play" class="h-12 sm:h-14 md:h-16" />
      </div>
    </div>

    <div
      v-if="type === 'image'"
      class="relative w-full max-w-[1200px] mx-auto rounded-[42px] overflow-hidden mt-8"
    >
      <img
        :src="imageSrc"
        :alt="imageAlt"
        class="w-full rounded-lg sm:rounded-xl md:rounded-2xl"
        loading="lazy"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, withDefaults, defineProps } from "vue";
import CallToActionText from "./CallToActionText.vue";

const props = withDefaults(
  defineProps<{
    class?: string;

    video?: string;
    title: string;
    highlight?: string;
    titleSuffix?: string;
    titleSuffix2?: string;
    highlightSuffix?: string;

    layout?: "left" | "center";
    type?: "image" | "video";

    wrapperClass?: string;

    imageSrc?: string;
    imageAlt?: string;
    imageClass?: string;

    videoSrc?: string;
    videoAlt?: string;
    videoClass?: string;

    playIcon?: string;
    playClass?: string;
  }>(),
  {
    videoClass:
      "relative w-full max-w-full sm:max-w-[600px] md:max-w-[800px] lg:max-w-[1200px] mx-auto rounded-[50px] overflow-hidden mt-4 sm:mt-6",
    playClass:
      "absolute inset-0 flex items-center justify-center bg-black/10 cursor-pointer",
    class: "py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-12",
  }
);

const hasStarted = ref(false);
const videoRef = ref<HTMLVideoElement | null>(null);

function playVideo() {
  if (videoRef.value) {
    videoRef.value.play();
    hasStarted.value = true;
  }
}
</script>
