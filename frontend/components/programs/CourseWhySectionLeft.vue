<template>
  <section class="bg-white overflow-hidden w-full">
    <div class="web-container max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row items-center gap-12 md:gap-20">

      <!-- Left Column: Image -->
      <div
        ref="imgCol"
        class="flex-1 w-full flex justify-center relative slide-wrap"
        :class="visible ? 'is-visible' : 'is-hidden'"
      >
        <div class="relative inline-block">
          <img
            :src="image"
            :alt="imageAlt || title"
            class="w-[260px] sm:w-[300px] md:w-[340px] lg:w-[380px] object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      <!-- Right Column: Text -->
      <div class="flex-1 text-left">
        <h2 class="text-[28px] md:text-[34px] font-bold text-[#1a202c] leading-snug mb-6">
          {{ title }}
        </h2>

        <p class="text-[15px] md:text-[16px] text-gray-500 leading-[1.8] text-justify">
          {{ description }}
        </p>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    image?: string;
    imageAlt?: string;
  }>(),
  {
    title: "Why B.Sc.CSIT Course in Nepal?",
    description:
      "The B.Sc.CSIT program in Nepal is designed for students who have completed their +2 levels or A-levels with a strong background in science and mathematics and who want to pursue a career in the IT field. This four-year program covers Networking, AI, Software Development, Database Management, and Programming.",
    image: "/phone.png",
    imageAlt: "",
  }
);

const imgCol = ref<HTMLElement | null>(null);
const visible = ref(false);

let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting;
    },
    {
      threshold: 0.25,
      rootMargin: "0px 0px -80px 0px",
    }
  );

  if (imgCol.value) observer.observe(imgCol.value);
});

onUnmounted(() => {
  observer?.disconnect();
});
</script>

<style scoped>
.slide-wrap {
  transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
              transform 1s cubic-bezier(0.16, 1, 0.3, 1),
              filter 1s ease;
  will-change: transform, opacity, filter;
}

/* hidden (left side) */
.is-hidden {
  opacity: 0;
  transform: translateX(-100px) scale(0.95);
  filter: blur(6px);
}

/* visible */
.is-visible {
  opacity: 1;
  transform: translateX(0) scale(1);
  filter: blur(0);
}
</style>