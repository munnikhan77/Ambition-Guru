<template>
  <section class="bg-white py-16 md:py-24 overflow-hidden w-full">
    <div class="web-container px-4 sm:px-8 lg:px-16 max-w-[1376px] mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        <!-- Left Side: Text and Buttons -->
        <div class="md:col-span-8 flex flex-col items-start">
          <h2 class="text-4xl md:text-[56px] font-bold text-[#1a202c] leading-tight mb-8">
            {{ title }}
          </h2>
          
          <div class="flex flex-wrap gap-4">
            <a 
              v-for="(btn, index) in buttons" 
              :key="index"
              :href="btn.link"
              class="border border-[#1a202c] rounded-[12px] px-6 py-3.5 text-[15px] font-bold text-[#1a202c] hover:bg-[#1a202c] hover:text-white transition-all duration-300 flex items-center gap-2 group"
            >
              {{ btn.label }}
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                stroke-width="2.5" 
                stroke-linecap="round" 
                stroke-linejoin="round"
                class="transform group-hover:translate-x-1 transition-transform"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>

        <!-- Right Side: QR Code -->
        <div class="md:col-span-4 flex justify-start md:justify-end">
          <div class="bg-[#f4f5f8] rounded-[24px] p-6 flex flex-col items-center justify-center w-full max-w-[240px]">
            <div class="bg-white p-3 rounded-[16px] mb-4 shadow-sm w-full aspect-square flex items-center justify-center">
              <img 
                :src="qrImage" 
                alt="QR Code" 
                class="w-full h-full object-contain"
              />
            </div>
            <p class="text-[15px] font-semibold text-[#1a202c] text-center mb-0.5 leading-tight">
              {{ qrTextTop }}
            </p>
            <p class="text-[13px] text-[#6b7280] text-center leading-tight">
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
