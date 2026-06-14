<template>
  <section class="bg-[#f8f9fa] overflow-hidden w-full">
    <div class="max-w-[1376px] web-container">
      <div class="bg-white rounded-[10px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] px-4 sm:px-6 relative pt-10 md:pt-14 border border-gray-100 flex flex-col md:flex-row items-stretch justify-between gap-6 md:gap-12 overflow-hidden">

        <!-- Left: Text content -->
        <div class="flex-1 relative pb-6 md:pb-14 z-10 mt-4 md:mt-6 px-2 sm:px-4">
          <div class="absolute -top-6 -left-2 sm:-top-8 sm:-left-4 select-none pointer-events-none z-0">
            <img src="/entypo_quote.png" class="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 object-contain" alt="Quote" />
          </div>

          <div class="relative z-10">
            <h2 class="text-[22px] sm:text-[28px] md:text-[36px] lg:text-[42px] text-[#292B3A] font-light mb-6 md:mb-8 leading-snug">
              {{ titlePrefix }} <strong class="font-bold text-[#292B3A]">{{ titleHighlight }}</strong>
            </h2>

            <div class="space-y-4 pr-0 md:pr-4">
              <p 
                v-for="(paragraph, i) in messageParagraphs" 
                :key="i"
                class="text-[#292B3A] font-normal text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[24px] leading-[1.8] text-justify"
              >
                {{ paragraph }}
              </p>
            </div>

            <div class="mt-6 md:mt-8 pt-2">
              <p class="font-bold text-[#292B3A] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[24px] mb-1">{{ authorName }}</p>
              <p class="font-bold text-[#292B3A] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[24px]">{{ authorTitle }}</p>
            </div>
          </div>
        </div>

        <!-- Right: Chief Image -->
        <div class="md:w-[380px] lg:w-[420px] flex-shrink-0 flex justify-center md:justify-end self-end relative z-0">
          <img
              :src="chiefImage"
              :alt="authorName"
              class="w-[220px] sm:w-[280px] md:w-full md:max-w-[380px] lg:max-w-[420px] h-auto object-contain object-bottom drop-shadow-md"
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
