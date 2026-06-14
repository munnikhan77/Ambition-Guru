<template>
  <section class="bg-white overflow-hidden w-full">
    <div class="web-container px-4 sm:px-8 lg:px-16 max-w-[1376px] mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
        <!-- Left Side: Text and Buttons -->
        <div class="md:col-span-8 flex flex-col items-start">
          <h2 class="text-[28px] sm:text-[36px] md:text-[48px] lg:text-[64px] font-bold text-[#292B3A] leading-tight mb-6 md:mb-8">
            {{ title }}
          </h2>

          <div class="flex flex-wrap gap-3 sm:gap-4">
            <a
              v-for="(btn, index) in buttons" 
              :key="index"
              :href="btn.link"
              class="border border-[#292B3A] rounded-[12px] px-4 sm:px-6 py-3 sm:py-3.5 text-[13px] sm:text-[15px] font-bold text-[#292B3A] hover:bg-[#1a202c] hover:text-white transition-all duration-300 flex items-center gap-2 group"
            >
            {{ btn.label }}
            <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>

        <!-- Right Side: QR Code -->
        <div class="md:col-span-4 flex justify-center md:justify-end">
          <div class="bg-[#ECEDF480] rounded-[24px] p-4 sm:p-6 flex flex-col items-center justify-center w-full max-w-[200px] sm:max-w-[240px] md:max-w-[260px]">
            <div class="bg-white p-3 rounded-[16px] mb-3 sm:mb-4 shadow-sm w-full aspect-square flex items-center justify-center">
              <img
                :src="qrImage" 
                alt="QR Code" 
                class="w-full h-full object-contain"
              />
            </div>
            <p class="text-[13px] sm:text-[15px] font-semibold text-[#1a202c] text-center mb-0.5 leading-tight">
              {{ qrTextTop }}
            </p>
            <p class="text-[12px] sm:text-[13px] text-[#6b7280] text-center leading-tight">
              {{ qrTextBottom }}
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  buttons: Array<{
    label: string
    link: string
  }>
  qrImage: string
  qrTextTop: string
  qrTextBottom: string
}>()
</script>
