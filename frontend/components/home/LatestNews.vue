<template>
  <section class="bg-white overflow-hidden w-full mb-6">
    <div class="max-w-[1376px] web-container mx-auto px-4 sm:px-8 relative">

      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-16 gap-6 sm:gap-0">
        <h2 class="text-[28px] sm:text-3xl md:text-[38px] text-[#2c3242] font-light leading-tight">
          {{ titlePrefix }} <strong class="font-bold text-[#1a202c]">{{ titleHighlight }}</strong>
        </h2>

        <!-- Carousel Controls -->
        <div class="flex gap-3 md:gap-4" v-if="showbutton">
          <!-- Prev -->
          <button
            @click="prev"
            :disabled="currentIndex === 0"
            :class="[
              'w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center transition-colors duration-200',
              currentIndex === 0
                ? 'border-[#292B3A1A] text-[#d1d5db] cursor-not-allowed'
                : 'border-[#292B3A] text-[#292B3A] hover:bg-[#292B3A] hover:text-[#d1d5db] cursor-pointer'
            ]"
          >
            <svg class="w-4 h-4 md:w-[18px] md:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>

          <!-- Next -->
          <button
            @click="next"
            :disabled="currentIndex >= maxIndex"
            :class="[
              'w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center transition-colors duration-200',
              currentIndex >= maxIndex
                ? 'border-[#292B3A1A] text-[#d1d5db] cursor-not-allowed'
                : 'border-[#292B3A] text-[#292B3A] hover:bg-[#292B3A] hover:text-white cursor-pointer'
            ]"
          >
            <svg class="w-4 h-4 md:w-[18px] md:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Carousel Viewport -->
      <div class="overflow-hidden">
        <div
          class="flex transition-transform duration-500 ease-in-out -mx-4"
          :style="{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }"
        >
          <NuxtLink
            v-for="(item, index) in newsItems"
            :key="index"
            :to="'/blogs/' + item.id"
            class="flex flex-col group cursor-pointer flex-shrink-0 px-4 lg:px-4"
            :style="{ width: `${100 / itemsPerPage}%` }"
          >
            <!-- Image -->
            <div class="w-full aspect-[4/3] lg:aspect-[3/2] overflow-hidden mb-6">
              <img
                :src="item.image"
                :alt="item.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <!-- Content -->
            <div class="flex flex-col flex-grow">
              <!-- Title -->
              <h3 class="line-clamp-2 text-[20px] lg:text-[24px] font-bold text-[#292B3A] leading-snug mb-4 group-hover:text-[#00aaff] transition-colors" :title="item.title">
                {{ item.title }}
              </h3>

              <!-- Meta Information -->
              <div class="flex justify-between items-center text-[14px] font-normal text-[#646884] mb-4">
                <div class="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <span>{{ item.date }}</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="18" cy="5" r="3"></circle>
                    <circle cx="6" cy="12" r="3"></circle>
                    <circle cx="18" cy="19" r="3"></circle>
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                  </svg>
                  <span>{{ item.shares }}</span>
                </div>
              </div>

              <!-- Excerpt -->
              <p class="line-clamp-3 text-[#646884] text-[16px] font-normal leading-relaxed">
                {{ item.excerpt }}
              </p>
            </div>
          </NuxtLink>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  titlePrefix?: string
  titleHighlight?: string
  showbutton?: boolean
  newsItems: Array<{
    id: number
    title: string
    date: string
    shares: string
    excerpt: string
    image: string
  }>
}>()

const windowWidth = ref(1024)

const itemsPerPage = computed(() => {
  if (windowWidth.value < 640) return 1
  if (windowWidth.value < 1024) return 2
  return 3
})

const currentIndex = ref(0)

const maxIndex = computed(() => Math.max(0, props.newsItems.length - itemsPerPage.value))

function prev() {
  if (currentIndex.value > 0) currentIndex.value--
}

function next() {
  if (currentIndex.value < maxIndex.value) currentIndex.value++
}

const handleResize = () => {
  windowWidth.value = window.innerWidth
  if (currentIndex.value > maxIndex.value) {
    currentIndex.value = Math.max(0, maxIndex.value)
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
