<template>
  <section class="bg-[#f9fafc] py-16 w-full overflow-hidden border-t border-gray-100 animate-fade-in">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20">

      <!-- Right Column: Phone Image -->
      <div
        ref="imgCol"
        class="flex-1 w-full flex justify-center relative slide-wrap"
        :class="visible ? 'is-visible' : 'is-hidden'"
      >
        <div class="relative w-full max-w-[280px] md:max-w-[320px] flex justify-center">
          <img
            :src="image"
            :alt="imageAlt || title || 'Course why illustration'"
            class="w-full h-auto object-contain drop-shadow-2xl"
          />
          <!-- Floating green badge -->
          <div class="absolute -bottom-2 -right-2 md:-right-6 bg-[#22c55e] text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>
      </div>

      <!-- Left Column: Text Content -->
      <div class="flex-1 text-left flex flex-col justify-center">
        <!-- Section Header -->
        <h2
          v-if="title"
          class="text-[26px] md:text-[32px] font-bold text-[#1c2230] leading-snug mb-6"
        >
          Why <span class="text-[#0088ff] font-bold">{{ courseHighlight }}</span>{{ titleRest }}?
        </h2>

        <!-- Paragraphs array -->
        <div class="space-y-5">
          <p
            v-for="(para, idx) in paragraphs"
            :key="idx"
            class="text-[14.5px] md:text-[15px] text-[#5c6a7c] leading-[1.85] text-justify font-medium"
          >
            {{ para }}
          </p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

const props = withDefaults(
  defineProps<{
    title?: string;
    paragraphs?: string[];
    image?: string;
    imageAlt?: string;
  }>(),
  {
    title: "Why B.Sc.CSIT Course in Nepal?",
    paragraphs: () => [
      "The B.Sc.CSIT program in Nepal is designed for students who have completed their +2 levels or A-levels with a strong background in science and mathematics and who want to pursue a career in the IT field."
    ],
    image: "/phone.png",
    imageAlt: ""
  }
);

// Extract the first word or course acronym to highlight it in brand blue
const courseHighlight = computed(() => {
  if (!props.title) return "";
  const cleanTitle = props.title.replace(/^Why\s+/i, "");
  const words = cleanTitle.split(" ");
  return words[0] || "";
});

const titleRest = computed(() => {
  if (!props.title) return "";
  const cleanTitle = props.title.replace(/^Why\s+/i, "");
  const words = cleanTitle.split(" ");
  return " " + words.slice(1).join(" ");
});

const imgCol = ref<HTMLElement | null>(null);
const visible = ref(false);

let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting;
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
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

.is-hidden {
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