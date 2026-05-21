<template>
  <section class="relative w-full overflow-hidden bg-[#f7f8fc] pt-[80px] pb-12">
    <div class="w-full px-8  flex flex-col md:flex-row items-center justify-between min-h-[480px]">
      
      <!-- Left Side: Copywriting -->
      <div class="flex-1 py-8 md:py-16 pr-0 md:pr-12 z-10 text-left animate-fade-in">
        <h1 class="text-4xl md:text-[56px] text-[#2c3242] font-light leading-tight mb-6">
          {{ titlePrefix }} 
          <strong class="font-bold text-[#1a202c]">
            {{ titleHighlight }}
          </strong>
          <span v-if="titleSuffix" class="font-light"> {{ titleSuffix }}</span>
        </h1>
        <p class="text-[16px] md:text-[17px] text-[#4b5563] leading-[1.8] max-w-[460px]">
          {{ description }}
        </p>
      </div>

      <div class="flex-1 w-full flex items-end justify-center relative min-h-[380px] md:min-h-[450px] mt-8 md:mt-0">
        
        <!-- Background Logo -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[550px] opacity-[0.05] select-none pointer-events-none z-0">
          <img src="/ambitions.png" alt="Background Logo" class="w-full h-auto object-contain"/>
        </div>

        <!-- Learn and Earn Graphic -->
        <div 
          v-if="showLearnEarn"
          class="absolute top-[5%] md:top-[10%] left-0 md:-left-[20%] z-20 w-[200px] md:w-[320px] select-none pointer-events-none"
        >
          <img src="/learnandLean.png" alt="Learn and Earn" class="w-full h-auto object-contain"/>
        </div>

        <!-- Graduation Cap Graphic -->
        <div 
          v-if="showGradCap"
          class="absolute top-[15%] md:top-[20%] right-0 md:-right-[5%] z-20 w-[70px] md:w-[100px] hover:scale-105 transition-transform duration-300 select-none cursor-pointer"
        >
          <img src="/ConvocationCap.png" alt="Graduation Cap" class="w-full h-auto object-contain"/>
        </div>

        <!-- Main Student Image -->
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
