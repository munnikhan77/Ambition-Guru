<template>
  <section class="bg-[#111827] text-white pt-24 pb-12 w-full overflow-hidden border-b border-gray-800 animate-fade-in">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col justify-center min-h-[140px]">
      
      <!-- Course Title -->
      <h1 class="text-[26px] md:text-[34px] font-bold text-white mb-2 leading-tight tracking-wide">
        {{ title }}
      </h1>
      
      <!-- Abbreviation and University in brand blue -->
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] md:text-[14.5px] mb-2 font-semibold">
        <span class="text-[#0088ff]">{{ abbreviation }}</span>
        <span class="text-gray-500">•</span>
        <span class="text-[#0088ff]">{{ university }}</span>
      </div>
      
      <!-- Degree level and duration -->
      <div class="flex items-center gap-2 text-[12.5px] md:text-[13.5px] text-gray-400 font-medium">
        <span>{{ level }}</span>
        <span>•</span>
        <span>{{ duration }}</span>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    abbreviation: string;
    university: string;
    level: string;
    duration: string;
  }>(),
  {
    title: "Bachelor of Science in Computer Science and Information Technology",
    abbreviation: "BSc CSIT",
    university: "Rajarshi Janak University",
    level: "Bachelors",
    duration: "4 years"
  }
);
</script>
