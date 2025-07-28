<template>
  <div class="px-30 py-20">
    <div
      class="grid grid-cols-[80%_20%] items-center relative max-w-[1200px] mx-auto h-[203px] px-4 py-12 gap-8 rounded-[40px] border border-[#FBEADD] bg-[#FEF8F3]"
    >
      <!-- Top-left image -->
      <img
        src="/assets/img/GetReadyDecorUp.png"
        alt="Corner Decoration"
        class="w-[230px] h-[130px] absolute top-0 left-0 rounded-l-[40px] z-0 object-cover"
      />

      <!-- Bottom-right image -->
      <img
        src="/assets/img/GetReadyDecorDown.png"
        alt="Corner Decoration"
        class="w-[250px] mx-auto absolute bottom-0 right-0 rounded-r-[40px] object-cover z-0"
      />
      <CallToActionText
        title="Ready To Get"
        highlight="Started?"
        description="Let’s be your companion along the way. Try our services, it's absolutely free."
        wrapper-class="px-5 py-5"
        description-class="text-base mt-2"
      />
      <div class="z-10">
        <UiButton to="/" label="Try It For Free" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import CallToActionText from "./CallToActionText.vue";
import UiButton from "./UiButton.vue";
</script>
