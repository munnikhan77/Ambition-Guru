<template>
  <section class="overflow-hidden w-full">
    <div class="web-container max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 relative">
      
      <!-- Section Title -->
      <h2 class="text-center text-3xl md:text-[42px] text-[#292B3A] mb-12 md:mb-16 font-light">
        {{ titlePrefix }}
        <strong class="font-bold text-[#292B3A] text-[42px]">
          {{ titleHighlight }}
        </strong>
      </h2>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[24px]">
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="bg-white rounded-[36px]
                 shadow-[0_10px_30px_rgba(0,0,0,0.06)]
                 overflow-hidden flex flex-col h-full
                 cursor-pointer
                 transition-all duration-300
                 hover:-translate-y-1
                 hover:shadow-[0_18px_60px_rgba(0,0,0,0.10)]
                 active:scale-[0.97]
                 active:shadow-[0_8px_20px_rgba(0,0,0,0.08)]
                 relative"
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
            />
          </div>
        </div>
      </div>

      <!-- Carousel Indicators -->
      <div class="flex justify-center mt-12 md:mt-16">
        <div class="flex items-center gap-2 bg-[#e8e9ee] px-4 py-2 rounded-full">
          <div class="w-1.5 h-1.5 rounded-full bg-white transition-all"></div>
          <div class="w-5 h-1.5 rounded-full bg-[#1a202c] transition-all"></div>
          <div class="w-1.5 h-1.5 rounded-full bg-white transition-all"></div>
          <div class="w-1.5 h-1.5 rounded-full bg-white transition-all"></div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  titlePrefix: string
  titleHighlight: string
  features: Array<{
    title: string
    description: string
    image: string
  }>
}>()
</script>