<template>
  <section class="relative w-full overflow-hidden bg-[#f7f8fc] pt-[80px] pb-12">
    <div class="w-full px-8  flex flex-col md:flex-row items-center justify-between min-h-[480px]">
      
      <!-- Left Side: Copywriting -->
      <div class="flex-1 py-8 md:py-16 pr-0 md:pr-12 z-10 text-left animate-fade-in">
        <h1 class="text-4xl md:text-[56px] text-[#292B3A] font-normal leading-tight mb-6">
          {{ titlePrefix }} 
          <strong class="font-bold text-[#292B3A]">
            {{ titleHighlight }}
          </strong>
          <span v-if="titleSuffix" class="font-light"> {{ titleSuffix }}</span>
        </h1>
        <p class="text-[16px] md:text-[24px] font-normal text-[#292B3A] leading-[1.8] max-w-[800px]">
          {{ description }}
        </p>
      </div>

      <div class="flex-1 w-full flex items-end justify-center relative min-h-[380px] md:min-h-[450px] mt-8 md:mt-0">
        <img
          :src="imageSrc"
          :alt="imageAlt"
          class="relative z-10 max-h-[380px] md:max-h-[460px] w-auto object-contain object-bottom select-none pointer-events-none"
        />
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix?: string;
    description: string;
    imageSrc: string;
    imageAlt?: string;
    showLearnEarn?: boolean;
    showGradCap?: boolean;
  }>(),
  {
    titleSuffix: "",
    imageAlt: "Student portrait",
    showLearnEarn: true,
    showGradCap: true
  }
);
</script>
