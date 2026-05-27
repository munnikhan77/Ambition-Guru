<template>
  <section class="bg-white pt-24 pb-0 w-full overflow-hidden animate-fade-in">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row items-center justify-between min-h-[220px] gap-8">

      <!-- Left: Title & Subtitle -->
      <div class="flex-1 flex flex-col justify-center py-8 md:py-12 max-w-[560px]">
        <h1 class="text-[32px] md:text-[42px] lg:text-[48px] font-extrabold text-[#111827] leading-tight tracking-tight mb-4">
          {{ title }}
        </h1>
        <p class="text-[15px] md:text-[16px] text-[#6b7280] font-medium">
          {{ subtitle }}
        </p>
      </div>

      <!-- Right: Hero Image -->
      <div class="flex-shrink-0 flex justify-end items-end w-full md:w-auto md:max-w-[420px]">
        <img
          src="/BSc Computer Science & Information Technology - Girl Image.png"
          alt="Student learning at Ambition Guru College"
          class="w-full max-w-[340px] md:max-w-[400px] h-auto object-contain select-none"
        />
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    subtitle: string;
  }>(),
  {
    title: "BSc Computer Science & Information Technology",
    subtitle: "Bachelors | 4 years"
  }
);
</script>
