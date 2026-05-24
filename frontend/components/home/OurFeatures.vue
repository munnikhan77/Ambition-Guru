<template>
  <section 
    class="overflow-hidden w-full relative group"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
  >
    <div class="web-container max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 relative">
      
      <!-- Section Title -->
      <h2 class="text-center text-3xl md:text-[42px] text-[#292B3A] mb-12 md:mb-16 font-light relative">
        {{ titlePrefix }}
        <strong class="font-bold text-[#292B3A] text-[42px]">
          {{ titleHighlight }}
        </strong>
      </h2>

      <!-- Navigation Arrows (Desktop and Large Screens) -->
      <div v-if="maxSlideIndex > 0" class="hidden md:block">
        <!-- Prev Button -->
        <button
          @click="slidePrev"
          class="absolute left-6 lg:left-10 top-[60%] -translate-y-1/2 z-20 
                 w-12 h-12 rounded-full 
                 flex items-center justify-center 
                 backdrop-blur-md bg-white/85 border border-[#e2e8f0] 
                 shadow-[0_4px_12px_rgba(0,0,0,0.05)]
                 text-[#292B3A] hover:bg-white hover:text-black
                 transition-all duration-300 cursor-pointer
                 disabled:opacity-30 disabled:pointer-events-none"
          :disabled="activeSlideIndex === 0"
          aria-label="Previous slide"
        >
          <svg class="w-5 h-5 animate-pulse-slow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <!-- Next Button -->
        <button
          @click="slideNext"
          class="absolute right-6 lg:right-10 top-[60%] -translate-y-1/2 z-20 
                 w-12 h-12 rounded-full 
                 flex items-center justify-center 
                 backdrop-blur-md bg-white/85 border border-[#e2e8f0] 
                 shadow-[0_4px_12px_rgba(0,0,0,0.05)]
                 text-[#292B3A] hover:bg-white hover:text-black
                 transition-all duration-300 cursor-pointer
                 disabled:opacity-30 disabled:pointer-events-none"
          :disabled="activeSlideIndex >= maxSlideIndex"
          aria-label="Next slide"
        >
          <svg class="w-5 h-5 animate-pulse-slow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      <!-- Features Slider Viewport -->
      <div 
        ref="viewportRef"
        class="overflow-hidden w-full cursor-grab active:cursor-grabbing select-none py-4"
        @mousedown="onDragStart"
        @mousemove="onDragMove"
        @mouseup="onDragEnd"
        @mouseleave="onDragEnd"
        @touchstart.passive="onTouchStart"
        @touchmove.passive="onTouchMove"
        @touchend="onDragEnd"
      >
        <div
          ref="trackRef"
          class="flex transition-transform ease-out will-change-transform"
          :style="{ 
            transform: `translateX(${trackOffset}px)`, 
            transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            gap: `${GAP}px`
          }"
        >
          <!-- Feature Card -->
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="bg-white rounded-[36px]
                   shadow-[0_10px_30px_rgba(0,0,0,0.06)]
                   overflow-hidden flex flex-col h-full
                   cursor-pointer
                   transition-all duration-300
                   hover:-translate-y-1.5
                   hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]
                   active:scale-[0.98]
                   active:shadow-[0_8px_20px_rgba(0,0,0,0.08)]
                   relative flex-shrink-0"
            :style="{ width: `${cardWidth}px` }"
          >
            <!-- Text Content -->
            <div class="p-8 lg:p-10 pb-0">
              <h3 class="text-[22px] lg:text-[24px] font-bold text-[#111827] mb-4">
                {{ feature.title }}
              </h3>
              <p class="text-[14px] lg:text-[15px] text-[#6b7280] leading-[1.7]">
                {{ feature.description }}
              </p>
            </div>

            <!-- Spacer -->
            <div class="flex-grow min-h-[40px]"></div>

            <!-- Image -->
            <div class="mt-auto px-4 lg:px-8 relative w-full h-[220px] lg:h-[280px]">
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

      <!-- Carousel Indicators (Hidden if no scrolling needed) -->
      <div v-if="maxSlideIndex > 0" class="flex justify-center mt-12 md:mt-16">
        <div class="flex items-center gap-2.5 bg-[#e8e9ee] px-5 py-2.5 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.03)]">
          <button
            v-for="(_, i) in (maxSlideIndex + 1)"
            :key="i"
            @click="goToSlide(i)"
            class="h-1.5 rounded-full transition-all duration-300 outline-none cursor-pointer"
            :class="i === activeSlideIndex 
              ? 'w-5 bg-[#1a202c]' 
              : 'w-1.5 bg-white hover:bg-gray-300'"
            :aria-label="`Go to slide ${i + 1}`"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps<{
  titlePrefix: string
  titleHighlight: string
  features: Array<{
    title: string
    description: string
    image: string
  }>
}>()

// Layout / Sizing refs
const viewportRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const cardWidth = ref(380) // default fallback
const activeSlideIndex = ref(0)
const trackOffset = ref(0)
const isDragging = ref(false)

// Constants
const GAP = 24 // gap in pixels (lg:gap-[24px])

// Get columns visible count based on screen width
const visibleColumns = ref(3)
function updateVisibleColumns() {
  if (typeof window === 'undefined') return
  const w = window.innerWidth
  if (w < 640) {
    visibleColumns.value = 1
  } else if (w < 1024) {
    visibleColumns.value = 2
  } else {
    visibleColumns.value = 3
  }
}

// Calculate card width and offset
function calculateLayout() {
  if (!viewportRef.value) return
  updateVisibleColumns()
  
  const viewportWidth = viewportRef.value.clientWidth
  const cols = visibleColumns.value
  
  // cardWidth = (viewportWidth - totalGaps) / cols
  const totalGapsWidth = GAP * (cols - 1)
  cardWidth.value = Math.floor((viewportWidth - totalGapsWidth) / cols)
  
  // Re-sync track offset
  syncOffset()
}

const maxSlideIndex = computed(() => {
  return Math.max(0, props.features.length - visibleColumns.value)
})

// Keep active index within valid bounds if screen size changes
watch(maxSlideIndex, (newMax) => {
  if (activeSlideIndex.value > newMax) {
    activeSlideIndex.value = newMax
  }
  syncOffset()
})

function syncOffset() {
  trackOffset.value = -activeSlideIndex.value * (cardWidth.value + GAP)
}

function goToSlide(index: number) {
  activeSlideIndex.value = Math.min(Math.max(index, 0), maxSlideIndex.value)
  syncOffset()
}

function slidePrev() {
  if (activeSlideIndex.value > 0) {
    goToSlide(activeSlideIndex.value - 1)
  }
}

function slideNext() {
  if (activeSlideIndex.value < maxSlideIndex.value) {
    goToSlide(activeSlideIndex.value + 1)
  }
}

// --- Mouse / Touch drag logic ---
let dragStartX = 0
let dragStartOffset = 0
let isTouch = false

function onDragStart(e: MouseEvent) {
  if (maxSlideIndex.value <= 0) return
  isDragging.value = true
  isTouch = false
  dragStartX = e.clientX
  dragStartOffset = trackOffset.value
  stopAutoplay()
}

function onDragMove(e: MouseEvent) {
  if (!isDragging.value || isTouch) return
  const deltaX = e.clientX - dragStartX
  
  // Apply a damping rubber-band effect if dragging past boundaries
  let targetOffset = dragStartOffset + deltaX
  const minOffset = -maxSlideIndex.value * (cardWidth.value + GAP)
  const maxOffset = 0
  
  if (targetOffset > maxOffset) {
    // Rubber band beyond start
    targetOffset = maxOffset + (targetOffset - maxOffset) * 0.3
  } else if (targetOffset < minOffset) {
    // Rubber band beyond end
    targetOffset = minOffset + (targetOffset - minOffset) * 0.3
  }
  
  trackOffset.value = targetOffset
}

function onTouchStart(e: TouchEvent) {
  if (maxSlideIndex.value <= 0) return
  isDragging.value = true
  isTouch = true
  dragStartX = e.touches[0].clientX
  dragStartOffset = trackOffset.value
  stopAutoplay()
}

function onTouchMove(e: TouchEvent) {
  if (!isDragging.value || !isTouch) return
  const deltaX = e.touches[0].clientX - dragStartX
  
  let targetOffset = dragStartOffset + deltaX
  const minOffset = -maxSlideIndex.value * (cardWidth.value + GAP)
  const maxOffset = 0
  
  if (targetOffset > maxOffset) {
    targetOffset = maxOffset + (targetOffset - maxOffset) * 0.3
  } else if (targetOffset < minOffset) {
    targetOffset = minOffset + (targetOffset - minOffset) * 0.3
  }
  
  trackOffset.value = targetOffset
}

function onDragEnd() {
  if (!isDragging.value) return
  isDragging.value = false
  
  // Snap to nearest item based on trackOffset
  const step = cardWidth.value + GAP
  const idealIndex = -trackOffset.value / step
  const newIndex = Math.min(Math.max(Math.round(idealIndex), 0), maxSlideIndex.value)
  
  goToSlide(newIndex)
  startAutoplay()
}

// --- Autoplay support ---
let autoplayTimer: ReturnType<typeof setInterval> | null = null
function startAutoplay() {
  if (maxSlideIndex.value <= 0) return
  stopAutoplay()
  autoplayTimer = setInterval(() => {
    if (activeSlideIndex.value >= maxSlideIndex.value) {
      goToSlide(0) // wrap around
    } else {
      slideNext()
    }
  }, 5000) // 5 seconds autoplay
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

// Life cycle
onMounted(() => {
  calculateLayout()
  window.addEventListener('resize', calculateLayout)
  startAutoplay()
})

onUnmounted(() => {
  window.removeEventListener('resize', calculateLayout)
  stopAutoplay()
})
</script>