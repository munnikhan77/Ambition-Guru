<template>
  <section class="bg-[#f5f7fc] py-16 md:pt-28 overflow-hidden w-full">
    <div class="w-full max-w-[1206px] mx-auto px-4 sm:px-8 lg:px-16 relative">

      <h2 class="text-center text-3xl md:text-[38px] text-[#1a202c] mb-16 md:mb-24 font-medium">
        {{ title }} <strong class="font-bold">{{ highlight }}</strong>
      </h2>

      <svg width="0" height="0" class="absolute hidden">
        <defs>
          <marker id="timeline-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6"
            orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#1a1f3c" opacity="0.6" />
          </marker>
        </defs>
      </svg>

      <div class="md:hidden flex flex-col gap-12">
        <div v-for="(step, i) in steps" :key="'mob-' + i" class="flex flex-col">
          <img :src="step.featuredImage" class="w-full aspect-[4/3] object-cover rounded-[20px] shadow-lg" />
          <div class="bg-white rounded-[20px] shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-6 relative mt-[-40px] z-10 mx-4">
            <div
              class="absolute -top-5 right-6 w-10 h-10 bg-[#1a1f3c] rounded-full flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
              </svg>
            </div>
            <h3 class="text-[18px] font-bold text-[#111827] mb-3">{{ step.title }}</h3>
            <p class="text-[14px] text-gray-500 leading-[1.7]">{{ step.description }}</p>
          </div>
        </div>
      </div>

      <div class="hidden md:grid grid-cols-4 gap-8 lg:gap-[23px] relative">

        <div class="flex flex-col gap-8 lg:gap-12 col1-animate">
          <template v-for="(item, i) in col1Items" :key="'c1-' + i">
            <img :src="item.src" class="w-full object-cover rounded-[16px] col1-img" :class="[
              item.aspect,
              item.type === 'bg'
                ? 'grayscale opacity-[0.25] shadow-sm'
                : 'shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative z-10',
              i === 0 ? 'pl-[50px] ' : ''
            ]" />
          </template>
        </div>

        <!-- COLUMN 2 -->
        <div class="flex flex-col gap-8 lg:gap-12">
          <template v-for="(item, i) in col2Items" :key="'c2-' + i">
            <img :src="item.src" class="w-full object-cover grayscale opacity-[0.25] rounded-[24px] shadow-sm"
              :class="item.aspect" />
          </template>
        </div>

        <!-- COLUMN 3 -->
        <div class="flex flex-col gap-8 lg:gap-12">
          <template v-for="(item, i) in col3Items" :key="'c3-' + i">
            <img :src="item.src" class="w-full object-cover rounded-[23px]" :class="[
              item.aspect,
              item.type === 'bg'
                ? 'grayscale opacity-[0.25] shadow-sm'
                : 'shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative z-10',
              i === 0 ? 'mt-[50px]' : ''

            ]" />
          </template>
        </div>

        <!-- COLUMN 4 — slides in from right -->
        <div class="flex flex-col gap-8 lg:gap-12 col4-animate">
          <template v-for="(item, i) in col4Items" :key="'c4-' + i">
            <img :src="item.src" class="w-full object-cover rounded-[23px] col4-img" :class="[
              item.aspect,
              item.type === 'bg'
                ? 'grayscale opacity-[0.25] shadow-sm'
                : 'shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative z-10'
            ]" />
          </template>
        </div>

        <!-- FLOATING STEP CARDS -->
   <template v-for="(step, i) in steps" :key="'card-' + i">
  <div
    class="absolute z-30"
    :style="{
      top: cardPositions[i]?.top,
      left: cardPositions[i]?.left,
      width: '32%'
    }"
  >
    <div class="absolute inset-x-0 bottom-0 top-4 bg-[#e5e7eb] rounded-[36px] translate-y-[12px] -z-10"></div>

    <div class="relative bg-white p-8 lg:p-[24px] rounded-b-[36px] rounded-tr-[16px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col w-full h-full">
      
      <div class="absolute -top-6 -right-3 w-14 h-14 bg-[#1a1f3c] rounded-full flex items-center justify-center shadow-lg z-40">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="26" height="26" fill="white">
          <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
          <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
        </svg>
      </div>

      <h3 class="text-[22px] lg:text-[24px] font-bold text-[#1f243c] mb-4">
        {{ step.title }}
      </h3>

      <p class="text-[15px] text-gray-500 leading-[1.75]">
        {{ step.description }}
      </p>
    </div>
  </div>
</template>

        <!-- CONNECTING LINES -->
        <template v-for="(step, i) in steps.slice(0, 4)" :key="'line-' + i">

          <div v-if="i === 0" class="absolute w-[60%] z-20 pointer-events-none" :style="{
            top: `calc(${10 + i * 20}% + 80px)`,
            height: `calc(20% - 120px)`,
            left: '20%'
          }">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 15 0 C 15 70, -10 60, 5 40 C 20 20, 85 30, 85 100" fill="none" stroke="#1a1f3c"
                stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" vector-effect="non-scaling-stroke" />
            </svg>
          </div>

          <div v-if="i === 1" class="absolute w-[35%] z-20 pointer-events-none" :style="{
            top: `calc(${10 + i * 20}% + 80px)`,
            height: `calc(20% - 120px)`,
            right: '10%'
          }">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 50 0 C 50 70, -20 70, -20 40 C -20 10, 50 30, 50 100" fill="none" stroke="#1a1f3c"
                stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" vector-effect="non-scaling-stroke" />
            </svg>
          </div>

          <div v-if="i === 2" class="absolute w-[60%] z-20 pointer-events-none" :style="{
            top: `calc(${10 + i * 20}% + 80px)`,
            height: `calc(20% - 120px)`,
            left: '20%'
          }">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 85 0 C 85 70, 110 60, 95 40 C 80 20, 15 30, 15 100" fill="none" stroke="#1a1f3c"
                stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" vector-effect="non-scaling-stroke" />
            </svg>
          </div>

          <div v-if="i === 3" class="absolute w-[60%] z-20 pointer-events-none" :style="{
            top: `calc(${10 + i * 20}% + 80px)`,
            height: `calc(20% - 120px)`,
            left: '20%'
          }">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 15 0 C 15 70, -10 60, 5 40 C 20 20, 85 30, 85 100" fill="none" stroke="#1a1f3c"
                stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" vector-effect="non-scaling-stroke" />
            </svg>
          </div>

        </template>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps<{
  title: string
  highlight: string
  steps: Array<{
    title: string
    description: string
    featuredImage: string
    bg1?: string
    bg2?: string
    bg3?: string
  }>
}>()

const cardAlign = ['left', 'right', 'right', 'left', 'right']

const cardPositions = [
  { top: '4%', left: '19%' },
  { top: '25%', left: '22%' },
  { top: '45%', left: '46%' },
  { top: '60%', left: '19%' },
  { top: '85%', left: '46%' },
]

const col1Items = computed(() => {
  return [
    { type: 'bg', src: props.steps[0]?.bg1, aspect: 'w-[240px] h-[361px]' },
    { type: 'featured', src: props.steps[1]?.featuredImage, aspect: 'w-[323px] h-[374px]' },
    { type: 'bg', src: props.steps[2]?.bg1, aspect: 'w-[323px] h-[310px]' },
    { type: 'featured', src: props.steps[3]?.featuredImage, aspect: 'w-[323px] h-[451px]' },
    { type: 'bg', src: props.steps[4]?.bg1, aspect: 'w-[300px] h-[479px]' },
  ].filter(item => item.src)
})

const col2Items = computed(() => {
  return [
    { type: 'bg', src: props.steps[0]?.bg2, aspect: 'w-[240px] h-[398px]' },
    { type: 'bg', src: props.steps[1]?.bg2, aspect: 'w-[301px] h-[301px]' },
    { type: 'bg', src: props.steps[2]?.bg2, aspect: 'w-[240px] h-[300px]' },
    { type: 'bg', src: props.steps[3]?.bg2, aspect: 'w-[240px] h-[300px]' },
    { type: 'bg', src: props.steps[4]?.bg2, aspect: 'w-[240px] h-[300px]' },
    { type: 'bg', src: props.steps[4]?.bg2, aspect: 'w-[240px] h-[300px]' },
  ].filter(item => item.src)
})

const col3Items = computed(() => {
  return [
    { type: 'featured', src: props.steps[0]?.featuredImage, aspect: 'w-[160px] h-[331px]' },
    { type: 'bg', src: props.steps[0]?.bg3, aspect: 'w-[240px] h-[323px]' },
    { type: 'bg', src: props.steps[1]?.bg3, aspect: 'w-[240px] h-[361px]' },
    { type: 'bg', src: props.steps[2]?.featuredImage, aspect: 'w-[240px] h-[361px]' },
    { type: 'bg', src: props.steps[3]?.bg3, aspect: 'aspect-w-[240px] h-[361px]' },
  ].filter(item => item.src)
})

const col4Items = computed(() => {
  return [
    { type: 'bg', src: props.steps[0]?.bg3, aspect: 'aspect-[4/5]' },
    { type: 'featured', src: props.steps[0]?.featuredImage, aspect: 'aspect-[4/5]' },
    { type: 'bg', src: props.steps[1]?.bg3, aspect: 'aspect-[16/9]' },
    { type: 'featured', src: props.steps[2]?.featuredImage, aspect: 'aspect-[4/5]' },
    { type: 'bg', src: props.steps[3]?.bg3, aspect: 'aspect-[16/9]' },
    { type: 'featured', src: props.steps[4]?.featuredImage, aspect: 'aspect-[4/5]' },
  ].filter(item => item.src)
})


let scrollHandler: (() => void) | null = null

onMounted(() => {
  const style = document.createElement('style')
  style.textContent = `
    .col1-img {
      opacity: 0;
      transform: translateX(-60px);
      transition: opacity 0.55s ease, transform 0.55s ease;
    }
    .col4-img {
      opacity: 0;
      transform: translateX(60px);
      transition: opacity 0.55s ease, transform 0.55s ease;
    }
    .col1-img.in-view,
    .col4-img.in-view {
      opacity: 1 !important;
      transform: translateX(0) !important;
    }
    .col1-img.grayscale.in-view {
      opacity: 0.25 !important;
    }
    .col4-img.grayscale.in-view {
      opacity: 0.25 !important;
    }
  `
  document.head.appendChild(style)

  const imgs = document.querySelectorAll<HTMLElement>('.col1-img, .col4-img')

  scrollHandler = () => {
    const vh = window.innerHeight
    imgs.forEach((img) => {
      const rect = img.getBoundingClientRect()
      // image is "in view" when it has crossed 85% from the top and isn't past the top
      const visible = rect.top < vh * 0.85 && rect.bottom > 0
      img.classList.toggle('in-view', visible)
    })
  }

  window.addEventListener('scroll', scrollHandler, { passive: true })
  scrollHandler() // run once on mount for anything already visible
})

onBeforeUnmount(() => {
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
})
</script>