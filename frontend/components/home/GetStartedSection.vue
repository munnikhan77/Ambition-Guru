<template>
  <div
    class="grid grid-cols-[80%_20%] items-center relative max-w-[1200px] mx-auto h-[203px] px-4 py-12 gap-8 rounded-[40px] border border-[#FBEADD] bg-[#FEF8F3]"
  >
    <!-- Top-left image -->
    <img
      src="/assets/img/GetReadyDecorUp.png"
      alt="Corner Decoration"
      class="w-[230px] h-[130px] absolute top-0 left-0 rounded-l-[40px]"
    />

    <!-- Bottom-right image -->
    <img
      src="/assets/img/GetReadyDecorDown.png"
      alt="Corner Decoration"
      class="w-[250px] mx-auto absolute bottom-0 right-0 rounded-r-[40px] object-cover"
    />
    <div class="w-full text-center lg:text-left flex flex-col gap-2 py-2 px-10">
      <h1
        class="font-semibold text-[36px] sm:text-[36px] lg:text-[36px] leading-[130%] font-sans"
      >
        Ready To Get <span class="text-[#E77619]">Started?</span>
      </h1>
      <p class="text-[#73849B] text-base leading-relaxed">
        Let’s be your companion along the way. Try our services, its absolutely
        free.
      </p>
    </div>
    <div class="justify-center lg:justify-start">
      <UButton
        to="/"
        label="Try It For Free"
        class="bg-[#2374E1] text-[16px] px-[32px] py-[12px] text-white rounded-full w-fit"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { UButton } from "#components";
</script>
