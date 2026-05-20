<template>
  <section class="bg-white py-16 md:py-20 overflow-hidden w-full">
    <div class="w-full px-4 sm:px-8 lg:px-16 max-w-[1536px] mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">

        <!-- Left: Message Content -->
        <div class="md:col-span-7 relative pl-0 md:pl-4">
          <!-- Decorative Big Quote -->
          <div class="absolute -top-4 -left-2 text-[120px] leading-none text-[#e8eaf0] font-serif select-none pointer-events-none">
            "
          </div>

          <div class="relative z-10">
            <!-- Title -->
            <h2 class="text-2xl md:text-[32px] text-[#2c3242] font-light mb-6 leading-snug">
              {{ titlePrefix }} <strong class="font-bold text-[#1a202c]">{{ titleHighlight }}</strong>
            </h2>

            <!-- Message Text -->
            <div class="space-y-4">
              <p 
                v-for="(paragraph, i) in messageParagraphs" 
                :key="i"
                class="text-[#4b5563] text-[15px] md:text-[16px] leading-[1.85]"
              >
                {{ paragraph }}
              </p>
            </div>

            <!-- Author -->
            <div class="mt-8 border-t border-[#e5e7eb] pt-6">
              <p class="font-bold text-[#1a202c] text-[15px] md:text-[16px]">{{ authorName }}</p>
              <p class="font-bold text-[#1a202c] text-[14px] md:text-[15px]">{{ authorTitle }}</p>
            </div>
          </div>
        </div>

        <!-- Right: Chief Photo -->
        <div class="md:col-span-5 flex justify-center md:justify-end">
          <div class="relative w-full max-w-[380px]">
            <img 
              :src="chiefImage" 
              :alt="authorName"
              class="w-full object-contain object-bottom rounded-2xl"
            />
          </div>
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
