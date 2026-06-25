<template>
  <div>
    <section
      v-for="(section, index) in sections"
      :key="index"
      class="bg-white py-16 w-full overflow-hidden"
    >
      <div
        class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col items-center gap-12 md:gap-20"
        :class="index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
      >
        <!-- Image Column -->
        <div
          ref="imgCols"
          class="flex-1 w-full flex justify-center slide-wrap"
          :class="[
            index % 2 === 0 ? 'slide-from-left' : 'slide-from-right',
            visibleMap[index] ? 'is-visible' : 'is-hidden',
          ]"
        >
          <div class="relative w-full max-w-[620px] aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <img
              :src="section.image"
              :alt="section.title || 'Course illustration'"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <!-- Text Column -->
        <div class="flex-1 text-left flex flex-col justify-center">
          <h2
            v-if="section.title"
            class="text-[26px] md:text-[32px] font-bold text-[#1c2230] leading-snug mb-6"
          >
            {{ section.title }}
          </h2>

          <div class="space-y-5">
            <p
              v-for="(para, pIdx) in section.paragraphs"
              :key="pIdx"
              class="text-[14.5px] md:text-[15px] text-[#5c6a7c] leading-[1.85] text-justify font-medium"
            >
              {{ para }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from "vue";

interface Section {
  title?: string;
  paragraphs?: string[];
  image?: string;
}

const props = defineProps<{
  sections: Section[];
}>();

const imgCols = ref<HTMLElement[]>([]);
const visibleMap = reactive<Record<number, boolean>>({});
let observers: IntersectionObserver[] = [];

onMounted(() => {
  // imgCols is an array ref because v-for + ref collects all matching elements
  const els = Array.isArray(imgCols.value)
    ? imgCols.value
    : [imgCols.value].filter(Boolean);

  els.forEach((el, i) => {
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        visibleMap[i] = entry.isIntersecting;
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );
    obs.observe(el);
    observers.push(obs);
  });
});

onUnmounted(() => {
  observers.forEach((obs) => obs.disconnect());
  observers = [];
});
</script>

<style scoped>
.slide-wrap {
  transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
    transform 1s cubic-bezier(0.16, 1, 0.3, 1),
    filter 1s ease;
  will-change: transform, opacity, filter;
}

.is-hidden.slide-from-left {
  opacity: 0;
  transform: translateX(-40px);
  filter: blur(4px);
}

.is-hidden.slide-from-right {
  opacity: 0;
  transform: translateX(40px);
  filter: blur(4px);
}

.is-visible {
  opacity: 1;
  transform: translateX(0);
  filter: blur(0);
}
</style>
