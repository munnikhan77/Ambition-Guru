<template>
  <section class="bg-white py-16 md:py-20 overflow-hidden select-none w-full">

    <!-- Title -->
    <div class="text-center mb-12 px-4">
      <h2 class="text-3xl md:text-[42px] text-[#2c3242] font-light">
        {{ data.titlePrefix }} <strong class="font-bold text-[#1a202c]">{{ data.titleHighlight }}</strong>
      </h2>
    </div>

    <!-- Marquee Strip -->
    <div class="relative w-full overflow-hidden py-4 mask-marquee">
      <div
        ref="trackRef"
        class="marquee-track flex items-center gap-6"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <div
          v-for="(partner, index) in [...data.partners, ...data.partners, ...data.partners, ...data.partners]"
          :key="'partner-' + index"
          class="flex-shrink-0 flex items-center justify-center bg-white border border-[#e5e7eb] rounded-[20px] shadow-[0_2px_16px_rgba(0,0,0,0.04)] px-8 py-5 w-[220px] h-[110px] hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-shadow duration-300"
        >
          <img
            :src="partner.logoSrc"
            :alt="partner.name"
            class="max-h-[64px] max-w-[160px] w-auto h-auto object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

export interface Partner {
  name: string;
  logoSrc: string;
  url?: string;
}

export interface VerticalsData {
  titlePrefix: string;
  titleHighlight: string;
  partners: Partner[];
}

defineProps<{
  data: VerticalsData;
}>();

const trackRef = ref<HTMLElement | null>(null);
let pauseTimer: ReturnType<typeof setTimeout> | null = null;

function handleMouseEnter() {
  if (pauseTimer) {
    clearTimeout(pauseTimer);
    pauseTimer = null;
  }
  if (trackRef.value) {
    trackRef.value.style.animationPlayState = 'paused';
  }
}

function handleMouseLeave() {
  pauseTimer = setTimeout(() => {
    if (trackRef.value) {
      trackRef.value.style.animationPlayState = 'running';
    }
  }, 800);
}
</script>

<style scoped>
.mask-marquee {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 15%,
    black 85%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 15%,
    black 85%,
    transparent 100%
  );
}

.marquee-track {
  animation: marquee 35s linear infinite;
  width: max-content;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>