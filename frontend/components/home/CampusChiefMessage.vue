<template>
  <section class="bg-[#f8f9fa] pb-16  overflow-hidden w-full ">
    <div class=" max-w-[1376px] web-container">
      <div class="bg-white rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative pt-10 md:pt-14  border border-gray-100 flex flex-col md:flex-row items-stretch justify-between gap-8 md:gap-12 overflow-hidden">
        
        <div class="flex-1 relative pb-10 md:pb-14 z-10 mt-4 md:mt-6 px-[20px]">
          <div class="absolute -top-6 -left-4 md:-top-8 md:-left-6 select-none pointer-events-none opacity-40 z-0">
            <img src="/entypo_quote.png" class="w-24 h-24 md:w-36 md:h-36 object-contain" alt="Quote" />
          </div>

          <div class="relative z-10">
            <h2 class="text-2xl md:text-[34px] text-[#2c3242] font-light mb-8 leading-snug">
              {{ titlePrefix }} <strong class="font-bold text-[#1a202c]">{{ titleHighlight }}</strong>
            </h2>

            <div class="space-y-4 pr-0 md:pr-4">
              <p 
                v-for="(paragraph, i) in messageParagraphs" 
                :key="i"
                class="text-[#4b5563] text-[15px] md:text-[16px] leading-[1.8] text-justify"
              >
                {{ paragraph }}
              </p>
            </div>

            <div class="mt-8 pt-2">
              <p class="font-bold text-[#1a202c] text-[15px] md:text-[16px] mb-1">{{ authorName }}</p>
              <p class="font-bold text-[#4b5563] text-[13px] md:text-[14px]">{{ authorTitle }}</p>
            </div>
          </div>
        </div>

        <!-- Right: Chief Image -->
        <div class="md:w-[420px] flex-shrink-0 flex justify-center md:justify-end self-end relative z-0">
          <img 
            :src="chiefImage" 
            :alt="authorName"
            class="w-full max-w-[320px] md:max-w-[420px] h-auto object-contain object-bottom drop-shadow-md"
          />
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  titlePrefix: string
  titleHighlight: string
  messageParagraphs: string[]
  authorName: string
  authorTitle: string
  chiefImage: string
}>()
</script>
