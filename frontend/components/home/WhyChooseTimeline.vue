<template>
  <section class="bg-[#f5f7fc] py-16 md:py-28 overflow-hidden w-full">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 relative">
      
      <h2 class="text-center text-3xl md:text-[38px] text-[#1a202c] mb-16 md:mb-24 font-medium">
        {{ title }} <strong class="font-bold">{{ highlight }}</strong>
      </h2>

      <svg width="0" height="0" class="absolute hidden">
        <defs>
          <marker id="timeline-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#1a1f3c" opacity="0.6" />
          </marker>
        </defs>
      </svg>

      <div class="md:hidden flex flex-col gap-12">
        <div v-for="(step, i) in steps" :key="'mob-'+i" class="flex flex-col">
          <img :src="step.featuredImage" class="w-full aspect-[4/3] object-cover rounded-[20px] shadow-lg" />
          <div class="bg-white rounded-[20px] shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-6 relative mt-[-40px] z-10 mx-4">
            <div class="absolute -top-5 right-6 w-10 h-10 bg-[#1a1f3c] rounded-full flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
              </svg>
            </div>
            <h3 class="text-[18px] font-bold text-[#111827] mb-3">{{ step.title }}</h3>
            <p class="text-[14px] text-gray-500 leading-[1.7]">{{ step.description }}</p>
          </div>
        </div>
      </div>

      <div class="hidden md:grid grid-cols-3 gap-8 lg:gap-12 relative">
        <div class="flex flex-col gap-8 lg:gap-12">
          <template v-for="(item, i) in col1Items" :key="'c1-'+i">
            <img :src="item.src" class="w-full object-cover rounded-[24px]" :class="[item.aspect, item.type === 'bg' ? 'grayscale opacity-[0.25] shadow-sm' : 'shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative z-10']" />
          </template>
        </div>

        <div class="flex flex-col gap-8 lg:gap-12 pt-24 lg:pt-32">
          <template v-for="(item, i) in col2Items" :key="'c2-'+i">
            <img :src="item.src" class="w-full object-cover grayscale opacity-[0.25] rounded-[24px] shadow-sm" :class="item.aspect" />
          </template>
        </div>

        <div class="flex flex-col gap-8 lg:gap-12">
          <template v-for="(item, i) in col3Items" :key="'c3-'+i">
            <img :src="item.src" class="w-full object-cover rounded-[24px]" :class="[item.aspect, item.type === 'bg' ? 'grayscale opacity-[0.25] shadow-sm' : 'shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative z-10']" />
          </template>
        </div>

        <template v-for="(step, i) in steps" :key="'card-'+i">
          <div 
            class="absolute bg-white rounded-[24px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-8 lg:p-10 z-30 flex flex-col justify-center"
            :style="{ 
              top: `calc(${10 + i * 20}% - 40px)`, 
              [cardAlign[i]]: '8%', 
              width: '40%' 
            }"
          >
            <div class="absolute -top-6 right-10 w-12 h-12 bg-[#1a1f3c] rounded-full flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="white">
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
              </svg>
            </div>
            <h3 class="text-[20px] lg:text-[22px] font-bold text-[#111827] mb-4">{{ step.title }}</h3>
            <p class="text-[15px] text-gray-500 leading-[1.8]">{{ step.description }}</p>
          </div>
        </template>

        <template v-for="(step, i) in steps.slice(0, 4)" :key="'line-'+i">
          <div v-if="i === 0" class="absolute w-[60%] z-20 pointer-events-none" :style="{ top: `calc(${10 + i * 20}% + 80px)`, height: `calc(20% - 120px)`, left: '20%' }">
             <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" overflow="visible">
                <path d="M 15 0 C 15 70, -10 60, 5 40 C 20 20, 85 30, 85 100" fill="none" stroke="#1a1f3c" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" marker-end="url(#timeline-arrow)" vector-effect="non-scaling-stroke" />
             </svg>
          </div>
          <div v-if="i === 1" class="absolute w-[35%] z-20 pointer-events-none" :style="{ top: `calc(${10 + i * 20}% + 80px)`, height: `calc(20% - 120px)`, right: '10%' }">
             <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" overflow="visible">
                <path d="M 50 0 C 50 70, -20 70, -20 40 C -20 10, 50 30, 50 100" fill="none" stroke="#1a1f3c" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" marker-end="url(#timeline-arrow)" vector-effect="non-scaling-stroke" />
             </svg>
          </div>
          <div v-if="i === 2" class="absolute w-[60%] z-20 pointer-events-none" :style="{ top: `calc(${10 + i * 20}% + 80px)`, height: `calc(20% - 120px)`, left: '20%' }">
             <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" overflow="visible">
                <path d="M 85 0 C 85 70, 110 60, 95 40 C 80 20, 15 30, 15 100" fill="none" stroke="#1a1f3c" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" marker-end="url(#timeline-arrow)" vector-effect="non-scaling-stroke" />
             </svg>
          </div>
          <div v-if="i === 3" class="absolute w-[60%] z-20 pointer-events-none" :style="{ top: `calc(${10 + i * 20}% + 80px)`, height: `calc(20% - 120px)`, left: '20%' }">
             <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" overflow="visible">
                <path d="M 15 0 C 15 70, -10 60, 5 40 C 20 20, 85 30, 85 100" fill="none" stroke="#1a1f3c" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4" marker-end="url(#timeline-arrow)" vector-effect="non-scaling-stroke" />
             </svg>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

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

const col1Items = computed(() => {
  return [
    { type: 'bg', src: props.steps[0]?.bg1, aspect: 'aspect-[3/4]' },
    { type: 'featured', src: props.steps[1]?.featuredImage, aspect: 'aspect-[4/5]' },
    { type: 'bg', src: props.steps[2]?.bg1, aspect: 'aspect-[4/3]' },
    { type: 'featured', src: props.steps[3]?.featuredImage, aspect: 'aspect-square' },
    { type: 'bg', src: props.steps[4]?.bg1, aspect: 'aspect-[3/4]' },
  ].filter(item => item.src)
})

const col2Items = computed(() => {
  return [
    { type: 'bg', src: props.steps[0]?.bg2, aspect: 'aspect-[4/5]' },
    { type: 'bg', src: props.steps[1]?.bg2, aspect: 'aspect-[3/4]' },
    { type: 'bg', src: props.steps[2]?.bg2, aspect: 'aspect-square' },
    { type: 'bg', src: props.steps[3]?.bg2, aspect: 'aspect-[4/3]' },
    { type: 'bg', src: props.steps[4]?.bg2, aspect: 'aspect-[4/5]' },
  ].filter(item => item.src)
})

const col3Items = computed(() => {
  return [
    { type: 'bg', src: props.steps[0]?.bg3, aspect: 'aspect-[16/9]' },
    { type: 'featured', src: props.steps[0]?.featuredImage, aspect: 'aspect-[4/5]' },
    { type: 'bg', src: props.steps[1]?.bg3, aspect: 'aspect-[16/9]' },
    { type: 'featured', src: props.steps[2]?.featuredImage, aspect: 'aspect-[4/5]' },
    { type: 'bg', src: props.steps[3]?.bg3, aspect: 'aspect-[16/9]' },
    { type: 'featured', src: props.steps[4]?.featuredImage, aspect: 'aspect-[4/5]' },
  ].filter(item => item.src)
})
</script>
