<template>
  <div
  :class="class" 
  class="flex flex-col items-center justify-center py-8 md:py-12 lg:py-16">
    <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <CallToActionText
        title="Discover the"
        highlight="Power"
        title-suffix2="of Each Module"
        size="m"
        layout="left"
        class="z-10 items-center"
      />
      <div class="pt-6 sm:pt-8 md:pt-10 lg:pt-12">
        <img
          :src="PowerOfModuleImage"
          alt="PowerOfModuleImage"
          class="w-full h-auto object-contain px-4 sm:px-8 md:px-16 lg:px-6"
          loading="lazy"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PowerOfModuleImage from "/assets/img/power-of-module.png";

const props = defineProps({
  title: String,
  highlight: String,
  titleSuffix: String,
  size: String,
  layout: String,
  image: String,
  class: String,
});
</script>
