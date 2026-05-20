<template>
  <section class="bg-white py-16 md:py-24 overflow-hidden w-full">
    <!-- Title container (retains standard padding) -->
    <div class="w-full px-4 sm:px-8 lg:px-16 max-w-[1536px] mx-auto mb-16">
      <h2 class="text-center text-3xl md:text-[42px] text-[#2c3242] font-light">
        {{ titlePrefix }} <strong class="font-bold text-[#1a202c]">{{ titleHighlight }}</strong>
      </h2>
    </div>

    <!-- Collage Grid (Full Bleed with viewport overflow to crop outer images) -->
    <div class="w-[106%] -ml-[3%] relative">
      <div class="grid grid-cols-4 gap-4 md:gap-6 lg:gap-8 items-start">
        
        <!-- Image 1 -->
        <div 
          class="translate-y-8 md:translate-y-16 overflow-hidden aspect-[3/4.5] h-[250px] sm:h-[350px] lg:h-[480px] w-full relative"
        >
          <transition name="fade">
            <img 
              :key="currentSetIndex"
              :src="imageSets[currentSetIndex]?.[0]?.url" 
              :alt="imageSets[currentSetIndex]?.[0]?.alt || 'Student Life'" 
              class="w-full h-full object-cover absolute inset-0"
            />
          </transition>
        </div>

        <!-- Image 2 -->
        <div 
          class="translate-y-0 overflow-hidden aspect-[3/5] h-[300px] sm:h-[420px] lg:h-[580px] w-full relative"
        >
          <transition name="fade">
            <img 
              :key="currentSetIndex"
              :src="imageSets[currentSetIndex]?.[1]?.url" 
              :alt="imageSets[currentSetIndex]?.[1]?.alt || 'Student Life'" 
              class="w-full h-full object-cover absolute inset-0"
            />
          </transition>
        </div>

        <!-- Image 3 -->
        <div 
          class="translate-y-6 md:translate-y-12 overflow-hidden aspect-[4/3] h-[180px] sm:h-[260px] lg:h-[360px] w-full relative"
        >
          <transition name="fade">
            <img 
              :key="currentSetIndex"
              :src="imageSets[currentSetIndex]?.[2]?.url" 
              :alt="imageSets[currentSetIndex]?.[2]?.alt || 'Student Life'" 
              class="w-full h-full object-cover absolute inset-0"
            />
          </transition>
        </div>

        <!-- Image 4 -->
        <div 
          class="translate-y-0 overflow-hidden aspect-[3/5] h-[300px] sm:h-[420px] lg:h-[580px] w-full relative"
        >
          <transition name="fade">
            <img 
              :key="currentSetIndex"
              :src="imageSets[currentSetIndex]?.[3]?.url" 
              :alt="imageSets[currentSetIndex]?.[3]?.alt || 'Student Life'" 
              class="w-full h-full object-cover absolute inset-0"
            />
          </transition>
        </div>

      </div>
    </div>

    <!-- Spacer below to compensate for translate offsets -->
    <div class="h-12 md:h-20"></div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  titlePrefix: string
  titleHighlight: string
  imageSets: Array<Array<{
    url: string
    alt: string
  }>>
}>()

const currentSetIndex = ref(0)
let timerId: any = null

onMounted(() => {
  if (props.imageSets.length > 1) {
    timerId = setInterval(() => {
      currentSetIndex.value = (currentSetIndex.value + 1) % props.imageSets.length
    }, 4000) // switch sets every 4 seconds
  }
})

onUnmounted(() => {
  if (timerId) {
    clearInterval(timerId)
  }
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
