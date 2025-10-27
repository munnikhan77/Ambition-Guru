<template>
  <div :class="Class" class="web-container gap-x-20 gap-y-10">
    <!-- Text Content -->
    <div :class="textWrapperClass">
      <div>
        <CallToActionText
          :title="title"
          :highlight="highlight"
          :titleSuffix="titleSuffix"
          :titleSuffix2="titleSuffix2"
          :highlightSuffix="highlightSuffix"
          :size="size"
          :class="props.class"
          :description="description"
          :description2="description2"
          :highlightColor="highlightColor"
          :titleClass="titleClass"
          :tag="tag"
        />
        <div
          v-if="buttonLabel"
          class="flex items-center justify-center lg:justify-start"
        >
          <UiButton
            class="cursor-pointer"
            :to="buttonTo"
            :label="buttonLabel"
            @click="$emit('button-click')"
          />
        </div>
      </div>
    </div>

    <!-- Image -->
    <div
      v-if="type === 'image'"
      :class="mediaWrapperClass"
      class="inline-flex items-center justify-center mt-10 lg:mt-0"
    >
      <img :src="imageSrc" :alt="imageAlt" :class="[imageClass]" loading="lazy"/>
    </div>

    <!-- Video -->
    <div
      v-if="type === 'video'"
      class="relative w-full max-w-[1200px] mx-auto rounded-[42px] overflow-hidden"
    >
      <video
        ref="videoRef"
        :src="videoSrc"
        :controls="hasStarted"
        class="w-full mx-auto rounded-[18px]"
        preload="metadata"
        type="video/mp4"
        muted
      />

      <div
        v-if="!hasStarted"
        class="absolute inset-0 flex items-center justify-center bg-black/10 cursor-pointer"
        @click="playVideo"
      >
        <img :src="playIcon" alt="Play" class="h-[48px]" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, withDefaults, defineProps } from "vue";
import CallToActionText from "./CallToActionText.vue";

const emit = defineEmits(["button-click"]);

const props = withDefaults(
  defineProps<{
    title?: string;
    highlight?: string;
    titleSuffix?: string;
    titleSuffix2?: string;
    highlightSuffix?: string;
    description?: string;
    description2?: string;
    class?: string;
    Class?: string;
    titleClass?: string;

    textWrapperClass?: string;
    mediaWrapperClass?: string;
    tag?: string;

    buttonLabel?: string;
    buttonTo?: string;

    size?: "sm" | "m" | "lg" | "lg-b";
    layout?: "normal" | "reverse";
    type?: "image" | "video";
    highlightColor?: "Gradient" | "normal";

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
    Class: "grid grid-cols-1 lg:grid-cols-2 items-center py-20 relative | ",
    buttonTo: "/",
    imageAlt: "Illustration",
    layout: "normal",
    type: "image",
    imageClass: "",
  }
);

// const layoutClass = computed(() =>
//   props.layout === "reverse"
//     ? "order-2 lg:order-1: order-1 lg:order-1 pr-30 pl-30"
//     : "max-w-[490px] text-center lg:text-left flex flex-col"
// );

const textWrapperClass = computed(() =>
  props.layout === "reverse"
    ? "order-2 lg:order-2 text-center lg:text-left"
    : "order-1 lg:order-1 text-center lg:text-left"
);

const mediaWrapperClass = computed(() =>
  props.layout === "reverse"
    ? "order-1 lg:order-1 flex justify-center"
    : "order-2 lg:order-2 flex justify-center"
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
