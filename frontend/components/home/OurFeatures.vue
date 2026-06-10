<template>
  <section class="overflow-hidden w-full relative">
    <div class="max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 relative">

      <!-- Section Title -->
      <h2 class="text-center text-3xl md:text-[42px] text-[#292B3A] mb-12 md:mb-16 font-light relative">
        {{ titlePrefix }}
        <strong class="font-bold text-[#292B3A]">
          {{ titleHighlight }}
        </strong>
      </h2>

      <!-- STATIC GRID: 3 or fewer items — no carousel, no indicators -->
      <div v-if="features.length <= 3" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(feature, index) in features"
          :key="'static-' + index"
          class="feature-card bg-white rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.13)]"
        >
          <!-- Text Content -->
          <div class="p-8 pb-0">
            <h3 class="text-[20px] lg:text-[22px] font-bold text-[#292B3A] mb-4">
              {{ feature.title }}
            </h3>
            <p class="text-[14px] lg:text-[15px] font-normal text-[#646884] leading-[1.75]">
              {{ feature.description }}
            </p>
          </div>

          <!-- Spacer -->
          <div class="flex-grow min-h-[32px]"></div>

          <!-- Image -->
          <div class="relative w-full h-[220px] lg:h-[280px] overflow-hidden">
            <img
              :src="feature.image"
              :alt="feature.title"
              class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto"
              draggable="false"
            />
          </div>
        </div>
      </div>

      <!-- CAROUSEL: More than 3 items -->
      <div v-else class="relative">
        <!-- Carousel Viewport -->
        <div class="overflow-hidden" ref="viewportRef">
          <div
            class="carousel-track flex gap-6"
            :class="isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''"
            :style="{ transform: `translateX(${translateX})` }"
          >
            <!-- Cloned last N cards before (for loop) -->
            <div
              v-for="(feature, index) in clonedBefore"
              :key="'clone-before-' + index"
              class="feature-card bg-white rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.13)] flex-shrink-0"
              :style="{ width: cardWidthStyle }"
            >
              <div class="p-8 pb-0">
                <h3 class="text-[20px] lg:text-[22px] font-bold text-[#292B3A] mb-4">{{ feature.title }}</h3>
                <p class="text-[14px] lg:text-[15px] font-normal text-[#646884] leading-[1.75]">{{ feature.description }}</p>
              </div>
              <div class="flex-grow min-h-[32px]"></div>
              <div class="relative w-full h-[220px] lg:h-[280px] overflow-hidden">
                <img :src="feature.image" :alt="feature.title" class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto" draggable="false" />
              </div>
            </div>

            <!-- Real cards -->
            <div
              v-for="(feature, index) in features"
              :key="'real-' + index"
              class="feature-card bg-white rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.13)] flex-shrink-0"
              :style="{ width: cardWidthStyle }"
            >
              <div class="p-8 pb-0">
                <h3 class="text-[20px] lg:text-[22px] font-bold text-[#292B3A] mb-4">{{ feature.title }}</h3>
                <p class="text-[14px] lg:text-[15px] font-normal text-[#646884] leading-[1.75]">{{ feature.description }}</p>
              </div>
              <div class="flex-grow min-h-[32px]"></div>
              <div class="relative w-full h-[220px] lg:h-[280px] overflow-hidden">
                <img :src="feature.image" :alt="feature.title" class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto" draggable="false" />
              </div>
            </div>

            <!-- Cloned first N cards after (for loop) -->
            <div
              v-for="(feature, index) in clonedAfter"
              :key="'clone-after-' + index"
              class="feature-card bg-white rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.13)] flex-shrink-0"
              :style="{ width: cardWidthStyle }"
            >
              <div class="p-8 pb-0">
                <h3 class="text-[20px] lg:text-[22px] font-bold text-[#292B3A] mb-4">{{ feature.title }}</h3>
                <p class="text-[14px] lg:text-[15px] font-normal text-[#646884] leading-[1.75]">{{ feature.description }}</p>
              </div>
              <div class="flex-grow min-h-[32px]"></div>
              <div class="relative w-full h-[220px] lg:h-[280px] overflow-hidden">
                <img :src="feature.image" :alt="feature.title" class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto" draggable="false" />
              </div>
            </div>
          </div>
        </div>

        <!-- Dot Indicators -->
        <div class="flex justify-center items-center gap-2 mt-10">
          <button
            v-for="(_, i) in features"
            :key="'dot-' + i"
            @click="goTo(i)"
            class="dot-btn transition-all duration-300 rounded-full"
            :class="i === realIndex ? 'dot-active' : 'dot-inactive'"
            :aria-label="`Go to slide ${i + 1}`"
          ></button>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'

const props = defineProps<{
  titlePrefix: string
  titleHighlight: string
  features: Array<{
    title: string
    description: string
    image: string
  }>
}>()

// ─── Carousel logic ────────────────────────────────────────────────────────────

const visibleCards = 3
const gapPx = 24 // gap-6 = 24px

// cardWidthStyle: each card takes 1/3 of the container width minus the gap share
const cardWidthStyle = computed(() => `calc((100% - ${(visibleCards - 1) * gapPx}px) / ${visibleCards})`)

// DOM layout: [clones-before (last N)] [real cards] [clones-after (first N)]
// currentIndex points into this flat array; real cards start at offset `visibleCards`
const clonedBefore = computed(() => props.features.slice(-visibleCards))
const clonedAfter = computed(() => props.features.slice(0, visibleCards))

const currentIndex = ref(visibleCards) // start at first real card
const isTransitioning = ref(true)
const viewportRef = ref<HTMLElement | null>(null)

// realIndex: maps DOM currentIndex → the actual features index (for dots)
const realIndex = computed(() => {
  const idx = currentIndex.value - visibleCards
  const n = props.features.length
  return ((idx % n) + n) % n
})

// translateX is computed from measured card px width

const cardWidthPx = ref(0)

function computeCardWidth() {
  if (viewportRef.value) {
    const containerWidth = viewportRef.value.offsetWidth
    cardWidthPx.value = (containerWidth - (visibleCards - 1) * gapPx) / visibleCards
  }
}

const translateX = computed(() => {
  if (cardWidthPx.value === 0) return '0px'
  return `-${currentIndex.value * (cardWidthPx.value + gapPx)}px`
})

// Watcher to handle seamless loop jump
let jumpTimeout: ReturnType<typeof setTimeout> | null = null

function goTo(realIdx: number) {
  currentIndex.value = realIdx + visibleCards
  isTransitioning.value = true
}

function next() {
  isTransitioning.value = true
  currentIndex.value++
  checkBounds()
}

function prev() {
  isTransitioning.value = true
  currentIndex.value--
  checkBounds()
}

function checkBounds() {
  // After transition ends, silently jump if at clone zone
  const n = props.features.length
  if (jumpTimeout) clearTimeout(jumpTimeout)
  jumpTimeout = setTimeout(() => {
    if (currentIndex.value >= n + visibleCards) {
      // We've gone past the last real card into after-clones → jump to start
      isTransitioning.value = false
      currentIndex.value = visibleCards
      nextTick(() => { isTransitioning.value = true })
    } else if (currentIndex.value < visibleCards) {
      // We've gone before the first real card into before-clones → jump to end
      isTransitioning.value = false
      currentIndex.value = n + visibleCards - 1
      nextTick(() => { isTransitioning.value = true })
    }
  }, 500) // match CSS duration
}

// Auto-play
let autoplayInterval: ReturnType<typeof setInterval> | null = null

function startAutoplay() {
  stopAutoplay()
  autoplayInterval = setInterval(() => {
    next()
  }, 3500)
}

function stopAutoplay() {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

onMounted(() => {
  if (props.features.length > 3) {
    computeCardWidth()
    window.addEventListener('resize', computeCardWidth)
    startAutoplay()
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', computeCardWidth)
  stopAutoplay()
  if (jumpTimeout) clearTimeout(jumpTimeout)
})
</script>

<style scoped>
.feature-card {
  min-height: 420px;
}

/* Carousel track: use inline-style for transform from computed */
.carousel-track {
  will-change: transform;
}

/* Dot indicator styles */
.dot-btn {
  cursor: pointer;
  border: none;
  background: transparent;
  padding: 0;
}

.dot-active {
  width: 28px;
  height: 10px;
  background-color: #292B3A;
  border-radius: 5px;
}

.dot-inactive {
  width: 10px;
  height: 10px;
  background-color: #d1d5db;
  border-radius: 50%;
}

.dot-inactive:hover {
  background-color: #9ca3af;
}
</style>