<template>
  <div :class="class">
    <!-- Title Section -->
    <CallToActionText
      :title="title"
      :highlight="highlight"
      :titleSuffix="titleSuffix"
      :highlightSuffix="highlightSuffix"
      :layout="layout"
    />

    <!-- Video Section -->
    <div :class="[videoClass]">
      <video
        ref="videoRef"
        :src="videoSrc"
        :controls="hasStarted"
        class="w-full rounded-[18px]"
        preload="metadata"
        type="video/mp4"
      ></video>

      <div v-if="!hasStarted" :class="[playClass]" @click="playVideo">
        <img :src="playIcon" alt="Play" class="h-[48px]" />
      </div>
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
    highlightSuffix?: string;

    layout?: "left" | "center";
    wrapperClass?: string;
    videoClass?: string;
    playClass?: string;

    videoSrc: string;
    playIcon?: string;
  }>(),
  {
    videoClass:
      "relative w-full max-w-[1200px] mx-auto rounded-[42px] overflow-hidden mt-6 | ",
    playClass:
      "absolute inset-0 flex items-center justify-center bg-black/10 cursor-pointer | ",
    class: "max-w-[1400px] mx-auto py-20 | ",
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
