<template>
  <section class="overflow-hidden w-full relative py-12">
    <!-- Section Title (Constrained to container) -->
    <div class="max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 relative mb-8 sm:mb-12 md:mb-16">
      <h2 class="text-center text-[28px] sm:text-[32px] md:text-[42px] lg:text-[48px] text-[#292B3A] font-light relative leading-tight">
        {{ titlePrefix }}
        <strong class="font-bold text-[#292B3A]">
          {{ titleHighlight }}
        </strong>
      </h2>
    </div>

    <!-- CAROUSEL: Full bleed viewport so cards can be extremely wide -->
    <div class="w-full relative px-4 sm:px-8 lg:px-16 max-w-[1920px] mx-auto">
      <!-- Carousel Viewport -->
      <div class="overflow-hidden w-full" ref="viewportRef">
        <div
            class="carousel-track flex gap-4 sm:gap-6 md:gap-8 py-[20px] bg-white"
            :class="isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''"
            :style="{ transform: `translateX(${translateX})` }"
        >
          <!-- Cloned last N cards before (for loop) -->
          <div
              v-for="(feature, index) in clonedBefore"
              :key="'clone-before-' + index"
              class="feature-card bg-white rounded-[20px] sm:rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] flex-shrink-0 w-[85vw] sm:w-[400px] md:w-[460px] lg:w-[500px] xl:w-[540px]"
          >
            <div class="p-6 sm:p-8 lg:p-10 pb-0">
              <h3 class="text-[20px] lg:text-[24px] font-bold text-[#292B3A] mb-3 lg:mb-4">{{ feature.title }}</h3>
              <p class="text-[14px] lg:text-[16px] font-normal text-[#646884] leading-[1.6] lg:leading-[1.75]">{{ feature.description }}</p>
            </div>
            <div class="flex-grow min-h-[30px] lg:min-h-[40px]"></div>
            <div class="relative w-full h-[200px] sm:h-[240px] lg:h-[300px] overflow-hidden bg-[#fafbfc] mt-auto">
              <img :src="feature.image" :alt="feature.title" class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto" draggable="false" />
            </div>
          </div>

          <!-- Real cards -->
          <div
              v-for="(feature, index) in features"
              :key="'real-' + index"
              class="feature-card bg-white rounded-[20px] sm:rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] flex-shrink-0 w-[85vw] sm:w-[400px] md:w-[460px] lg:w-[500px] xl:w-[540px]"
          >
            <div class="p-6 sm:p-8 lg:p-10 pb-0">
              <h3 class="text-[20px] lg:text-[24px] font-bold text-[#292B3A] mb-3 lg:mb-4">{{ feature.title }}</h3>
              <p class="text-[14px] lg:text-[16px] font-normal text-[#646884] leading-[1.6] lg:leading-[1.75]">{{ feature.description }}</p>
            </div>
            <div class="flex-grow min-h-[30px] lg:min-h-[40px]"></div>
            <div class="relative w-full h-[200px] sm:h-[240px] lg:h-[300px] overflow-hidden bg-[#fafbfc] mt-auto">
              <img :src="feature.image" :alt="feature.title" class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto" draggable="false" />
            </div>
          </div>

          <!-- Cloned first N cards after (for loop) -->
          <div
              v-for="(feature, index) in clonedAfter"
              :key="'clone-after-' + index"
              class="feature-card bg-white rounded-[20px] sm:rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] flex-shrink-0 w-[85vw] sm:w-[400px] md:w-[460px] lg:w-[500px] xl:w-[540px]"
          >
            <div class="p-6 sm:p-8 lg:p-10 pb-0">
              <h3 class="text-[20px] lg:text-[24px] font-bold text-[#292B3A] mb-3 lg:mb-4">{{ feature.title }}</h3>
              <p class="text-[14px] lg:text-[16px] font-normal text-[#646884] leading-[1.6] lg:leading-[1.75]">{{ feature.description }}</p>
            </div>
            <div class="flex-grow min-h-[30px] lg:min-h-[40px]"></div>
            <div class="relative w-full h-[200px] sm:h-[240px] lg:h-[300px] overflow-hidden bg-[#fafbfc] mt-auto">
              <img :src="feature.image" :alt="feature.title" class="w-full h-full object-contain object-bottom absolute bottom-0 left-0 right-0 mx-auto" draggable="false" />
            </div>
          </div>
        </div>
      </div>

      <!-- Dot Indicators -->
      <div class="flex justify-center items-center gap-2 mt-12" v-if="features.length > 1">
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

// We need enough clones to fill any massive ultrawide screen.
const numClones = 5

const clonedBefore = computed(() => {
  if (!props.features || props.features.length === 0) return []
  let arr: any[] = []
  while (arr.length < numClones) {
    arr = [...props.features, ...arr]
  }
  return arr.slice(-numClones)
})

const clonedAfter = computed(() => {
  if (!props.features || props.features.length === 0) return []
  let arr: any[] = []
  while (arr.length < numClones) {
    arr = [...arr, ...props.features]
  }
  return arr.slice(0, numClones)
})

const currentIndex = ref(numClones) // start at first real card
const isTransitioning = ref(true)
const viewportRef = ref<HTMLElement | null>(null)

// realIndex: maps DOM currentIndex → the actual features index (for dots)
const realIndex = computed(() => {
  if (!props.features || props.features.length === 0) return 0
  const idx = currentIndex.value - numClones
  const n = props.features.length
  return ((idx % n) + n) % n
})

// translateX is computed from dynamically measured card px width + gap
const cardWidthPx = ref(0)
const gapPx = ref(24) // Default to 24px (gap-6), but we will dynamically measure if needed

function computeCardWidth() {
  if (viewportRef.value) {
    const track = viewportRef.value.querySelector('.carousel-track')
    if (track && track.children.length > 0) {
      cardWidthPx.value = (track.children[0] as HTMLElement).offsetWidth

      // Determine gap dynamically based on screen size classes (gap-4 is 16px, gap-6 is 24px, gap-8 is 32px)
      const isMd = window.innerWidth >= 768;
      const isSm = window.innerWidth >= 640;
      gapPx.value = isMd ? 32 : (isSm ? 24 : 16);
    }
  }
}

const translateX = computed(() => {
  if (cardWidthPx.value === 0) return '0px'
  return `-${currentIndex.value * (cardWidthPx.value + gapPx.value)}px`
})

// Watcher to handle seamless loop jump
let jumpTimeout: ReturnType<typeof setTimeout> | null = null

function goTo(realIdx: number) {
  currentIndex.value = realIdx + numClones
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
  if (!props.features || props.features.length === 0) return
  const n = props.features.length
  if (jumpTimeout) clearTimeout(jumpTimeout)
  jumpTimeout = setTimeout(() => {
    if (currentIndex.value >= n + numClones) {
      // We've gone past the last real card into after-clones → jump to start
      isTransitioning.value = false
      currentIndex.value = numClones + (currentIndex.value - (n + numClones))
      nextTick(() => {
        void viewportRef.value?.offsetHeight // Force reflow
        isTransitioning.value = true
      })
    } else if (currentIndex.value < numClones) {
      // We've gone before the first real card into before-clones → jump to end
      isTransitioning.value = false
      currentIndex.value = n + currentIndex.value
      nextTick(() => {
        void viewportRef.value?.offsetHeight
        isTransitioning.value = true
      })
    }
  }, 500) // match CSS duration
}

// Auto-play
let autoplayInterval: ReturnType<typeof setInterval> | null = null

function startAutoplay() {
  stopAutoplay()
  if (!props.features || props.features.length <= 1) return
  autoplayInterval = setInterval(() => {
    next()
  }, 4000)
}

function stopAutoplay() {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

onMounted(() => {
  if (props.features && props.features.length > 0) {
    computeCardWidth()
    setTimeout(computeCardWidth, 150) // Fallback to ensure fonts/images trigger layout correctly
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
  min-height: 480px;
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
  width: 32px;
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