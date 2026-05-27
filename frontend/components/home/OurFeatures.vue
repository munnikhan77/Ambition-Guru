<template>
  <section class="overflow-hidden w-full relative group">
    <div class=" max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 relative">

      <!-- Section Title -->
      <h2 class="text-center text-3xl md:text-[42px] text-[#292B3A] mb-12 md:mb-16 font-light relative">
        {{ titlePrefix }}
        <strong class="font-bold text-[#292B3A] text-[42px]">
          {{ titleHighlight }}
        </strong>
      </h2>

    </div>

    <!-- Marquee Strip (full-width, outside container so cards bleed edge-to-edge) -->
    <div class="relative w-full py-4 mask-marquee" style="overflow-x: hidden; overflow-y: visible;">
      <div
        ref="trackRef"
        class="marquee-track flex items-stretch gap-6"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <!-- Duplicate 4× for a seamless infinite loop -->
        <div
          v-for="(feature, index) in [...features, ...features, ...features, ...features]"
          :key="'feature-' + index"
          class="bg-white rounded-[36px]
                 shadow-lg
                 overflow-hidden flex flex-col
                 cursor-pointer
                 transition-all duration-300
                 hover:-translate-y-1.5
                 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]
                 active:scale-[0.98]
                 active:shadow-[0_8px_20px_rgba(0,0,0,0.08)]
                 flex-shrink-0 card-width"
        >
          <!-- Text Content -->
          <div class="p-8 lg:p-10 pb-0">
            <h3 class="text-[22px] lg:text-[24px] font-bold text-[#292B3A] mb-4">
              {{ feature.title }}
            </h3>
            <p class="text-[14px] lg:text-[16px] font-normal text-[#646884] leading-[1.7]">
              {{ feature.description }}
            </p>
          </div>

          <!-- Spacer -->
          <div class="flex-grow min-h-[40px]"></div>

          <!-- Image -->
          <div class="mt-auto px-4 lg:px-8 relative w-full h-[220px] lg:h-[286px]">
            <img
              :src="feature.image"
              :alt="feature.title"
              class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  titlePrefix: string
  titleHighlight: string
  features: Array<{
    title: string
    description: string
    image: string
  }>
}>()

const trackRef = ref<HTMLElement | null>(null)
let pauseTimer: ReturnType<typeof setTimeout> | null = null

function handleMouseEnter() {
  if (pauseTimer) {
    clearTimeout(pauseTimer)
    pauseTimer = null
  }
  if (trackRef.value) {
    trackRef.value.style.animationPlayState = 'paused'
  }
}

function handleMouseLeave() {
  pauseTimer = setTimeout(() => {
    if (trackRef.value) {
      trackRef.value.style.animationPlayState = 'running'
    }
  }, 800)
}
</script>

<style scoped>

.card-width {
  width: calc((100vw - 48px) / 3);
}

@media (max-width: 1023px) {
  .card-width {
    width: calc((100vw - 36px) / 2);
  }
}

@media (max-width: 639px) {
  /* ~1.5 cards visible: (vw - gap) / 1.5  */
  .card-width {
    width: calc((100vw - 24px) / 1.5);
  }
}

/* Fade edges so cards bleed in/out */
/* .mask-marquee {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
} */

.marquee-track {
  animation: marquee 50s linear infinite;
  width: max-content;
}

@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
</style>