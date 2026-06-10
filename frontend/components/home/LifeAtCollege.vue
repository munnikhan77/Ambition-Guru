<template>
  <section class="overflow-hidden w-full ">
    <!-- Title -->
    <div class="w-full px-4 sm:px-8 lg:px-16 max-w-[1376px] mx-auto mb-12 mt-[20px]">
      <p class="text-center text-3xl md:text-[42px] text-[#292B3A] mb-12 md:mb-16 mt-16 font-[300px]">
        {{ titlePrefix }} <strong class="font-bold  text-[42px]text-[#292B3A]">{{ titleHighlight }}</strong>
      </p>
    </div>

    <!-- Carousel Track Wrapper -->
    <div
      class="carousel-wrapper"
      ref="wrapperRef"
      @mousedown="onDragStart"
      @mousemove="onDragMove"
      @mouseup="onDragEnd"
      @mouseleave="onDragEnd"
      @touchstart.passive="onTouchStart"
      @touchmove.passive="onTouchMove"
      @touchend="onDragEnd"
    >
      <div
        class="carousel-track"
        ref="trackRef"
        :style="{ transform: `translateX(${trackOffset}px)`, transition: isAnimating ? 'transform 0.6s ease' : 'none' }"
      >
        <!-- Render doubled images for seamless infinite loop -->
        <div
          v-for="(img, i) in doubledImages"
          :key="i"
          class="carousel-item"
          :class="getItemClass(i)"
          :style="{ width: itemWidth + 'px' }"
        >
          <img
            :src="img.url"
            :alt="img.alt || 'Life at College'"
            draggable="false"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  titlePrefix: string
  titleHighlight: string
  imageSets: Array<Array<{ url: string; alt: string }>>
}>()

// Flatten all images from all sets into one list
const allImages = computed(() => props.imageSets.flat())

// Double the list for seamless infinite loop
const doubledImages = computed(() => [...allImages.value, ...allImages.value])

// Alternate big / small — both bottom-aligned via flex-end on the track
function getItemClass(index: number): string {
  return index % 2 === 0 ? 'item-big' : 'item-small'
}

// --- Carousel state ---
const wrapperRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const trackOffset = ref(0)
const isAnimating = ref(false)

const GAP = 16 // px (smaller on mobile)

// Responsive: 1 on mobile, 2 on tablet, 4 on desktop
function getItemsVisible(): number {
  const w = window.innerWidth
  if (w < 640)  return 1
  if (w < 1024) return 2
  return 4
}

// Dynamically computed item width so the right count fits in the wrapper
const itemWidth = ref(280)
const ITEM_WIDTH = computed(() => itemWidth.value + GAP)

let autoTimer: ReturnType<typeof setInterval> | null = null
let halfLength = 0 // pixel width of one full set of images

function getItemPx() {
  if (!wrapperRef.value) return
  const visible = getItemsVisible()
  const totalGaps = (visible - 1) * GAP
  itemWidth.value = Math.floor((wrapperRef.value.clientWidth - totalGaps) / visible)
}

function getHalfWidth() {
  const n = allImages.value.length
  return n * ITEM_WIDTH.value
}


function startAuto() {
  autoTimer = setInterval(() => {
    if (!isDragging) slideNext()
  }, 3000)
}

function stopAuto() {
  if (autoTimer) {
    clearInterval(autoTimer)
    autoTimer = null
  }
}

function slideNext() {
  isAnimating.value = true
  trackOffset.value -= ITEM_WIDTH.value

  // After transition ends, snap back silently if past the halfway clone
  setTimeout(() => {
    isAnimating.value = false
    halfLength = getHalfWidth()
    if (Math.abs(trackOffset.value) >= halfLength) {
      trackOffset.value += halfLength
    }
  }, 650)
}

// --- Drag / Touch ---
let isDragging = false
let dragStartX = 0
let dragStartOffset = 0

function onDragStart(e: MouseEvent) {
  isDragging = true
  dragStartX = e.clientX
  dragStartOffset = trackOffset.value
  stopAuto()
}

function onDragMove(e: MouseEvent) {
  if (!isDragging) return
  const delta = e.clientX - dragStartX
  trackOffset.value = dragStartOffset + delta
}

function onDragEnd() {
  if (!isDragging) return
  isDragging = false

  // Snap to nearest item
  isAnimating.value = true
  const snapped = Math.round(trackOffset.value / ITEM_WIDTH.value) * ITEM_WIDTH.value
  trackOffset.value = snapped

  setTimeout(() => {
    isAnimating.value = false
    halfLength = getHalfWidth()
    if (Math.abs(trackOffset.value) >= halfLength) {
      trackOffset.value = trackOffset.value + halfLength
    } else if (trackOffset.value > 0) {
      trackOffset.value = trackOffset.value - halfLength
    }
    startAuto()
  }, 650)
}

let touchStartX = 0
function onTouchStart(e: TouchEvent) {
  touchStartX = e.touches[0].clientX
  dragStartOffset = trackOffset.value
  stopAuto()
}
function onTouchMove(e: TouchEvent) {
  const delta = e.touches[0].clientX - touchStartX
  trackOffset.value = dragStartOffset + delta
}

onMounted(() => {
  getItemPx()
  halfLength = getHalfWidth()
  startAuto()

  window.addEventListener('resize', () => {
    getItemPx()
    halfLength = getHalfWidth()
  })
})

onUnmounted(() => {
  stopAuto()
})
</script>

<style scoped>
.carousel-wrapper {
  width: 100%;
  overflow: hidden;
  cursor: grab;
  user-select: none;
  padding-bottom: 48px; /* space for stagger-down items */
}

.carousel-wrapper:active {
  cursor: grabbing;
}

.carousel-track {
  display: flex;
  gap: 16px;
  align-items: flex-end; /* bottom-align all items */
  will-change: transform;
  padding-left: 16px;
}

@media (min-width: 640px) {
  .carousel-track {
    gap: 20px;
    padding-left: 20px;
  }
}

@media (min-width: 1024px) {
  .carousel-track {
    gap: 24px;
    padding-left: 24px;
  }
}

/* Each card — width is set via inline style from JS (1/4 of wrapper) */
.carousel-item {
  flex: 0 0 auto;
  /* width bound via :style */
  overflow: hidden;
  border-radius: 6px;
  position: relative;
}

.carousel-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  pointer-events: none;
}

/* Big (index 0, 2, 4…) */
.item-big {
  height: 300px;
}

/* Small (index 1, 3, 5…) */
.item-small {
  height: 200px;
}

@media (min-width: 640px) {
  .item-big   { height: 360px; }
  .item-small { height: 240px; }
}

@media (min-width: 1024px) {
  .item-big   { height: 420px; }
  .item-small { height: 280px; }
}

@media (min-width: 1280px) {
  .item-big   { height: 460px; }
  .item-small { height: 300px; }
}
</style>
