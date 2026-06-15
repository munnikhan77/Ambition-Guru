<template>
  <section class="bg-[#fbfbfd] overflow-hidden w-full -mt-10">
    <div class="px-4 sm:px-8 lg:px-16 xl:px-32 pb-12 mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        <!-- Left Side: Text and Buttons -->
        <div class="md:col-span-8 flex flex-col items-center md:items-start text-center md:text-left order-last md:order-first mt-6 md:mt-0">
          <h2 class="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] xl:text-[64px] font-bold text-[#292B3A] leading-tight mb-6">
            {{ title }}
          </h2>

          <div class="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
            <a
              v-for="(btn, index) in buttons" 
              :key="index"
              :href="btn.link"
              class="border border-[#292B3A] rounded-[8px] px-4 sm:px-6 py-2.5 sm:py-3 text-[14px] sm:text-[15px] font-bold text-[#292B3A] hover:bg-[#1a202c] hover:text-white transition-all duration-300 flex items-center gap-2 group"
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
                class="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>

        <!-- Right Side: QR Code -->
        <div class="md:col-span-4 flex justify-center md:justify-end order-first md:order-last sm:mt-0 mt-4">
          <div class="bg-[#ECEDF480] rounded-b-[24px] p-4 sm:p-6 flex flex-col items-center justify-center w-full max-w-[180px] sm:max-w-[220px] md:max-w-[260px]">
            <div class="bg-white mb-3 sm:mb-4 w-full aspect-square flex items-center justify-center rounded-[8px] overflow-hidden">
              <img
                :src="qrImage" 
                alt="QR Code" 
                class="w-full h-full object-contain"
              />
            </div>
            <p class="text-[14px] sm:text-[16px] lg:text-[18px] font-semibold text-[#1a202c] text-center mb-1 leading-tight">
              {{ qrTextTop }}
            </p>
            <p class="text-[12px] sm:text-[13px] lg:text-[14px] text-[#6b7280] text-center leading-tight">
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
