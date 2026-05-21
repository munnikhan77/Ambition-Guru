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

      <!-- Right Side: Student Image + Floating Cards & Deco -->
      <div class="flex-1 w-full flex items-end justify-center relative min-h-[380px] md:min-h-[450px] mt-8 md:mt-0">
        
        <!-- Faint Hexagonal Emblem in background -->
        <div class="absolute right-0 bottom-0 w-[280px] md:w-[380px] h-[280px] md:h-[380px] opacity-[0.03] select-none pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
            <polygon points="100,5 180,50 180,150 100,195 20,150 20,50" fill="none" stroke="#1a202c" stroke-width="4"/>
          </svg>
        </div>

        <!-- Floating Card: Learn and Earn -->
        <div 
          v-if="showLearnEarn"
          class="absolute top-[10%] left-[5%]  cursor-pointer"
        >
        <img src="assets/img/learnandLean.png" :alt="imageAlt" class="w-full h-full object-cover"/>
          
        </div>

        <div 
          v-if="showGradCap"
          class="absolute top-[15%] right-[10%]  p-4.5 z-20 hover:scale-105 transition-transform duration-300 select-none cursor-pointer"
        >

        <img src="assets/img/ConvocationCap.png" :alt="imageAlt" class="w-full h-full object-cover"/>
          
        </div>

        <img
          :src="imageSrc"
          :alt="imageAlt"
          class="relative z-10 max-h-[380px] md:max-h-[440px] w-auto object-contain object-bottom select-none pointer-events-none"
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
