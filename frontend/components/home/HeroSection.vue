<template>
  <section class="relative w-full h-screen h-dvh overflow-hidden" style="margin-top: 0; top: 0;">
    
    <!-- Background Video & Dark Overlay -->
    <div class="absolute inset-0 z-0" style="background: #1a1a1a;">
      <video
        ref="videoRef"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        class="w-full h-full object-cover object-center"
        style="transform: scale(1.12); transform-origin: center center;"
      >
        <source :src="videoSrc" type="video/mp4" />
      </video>

      <!-- Base black overlay -->
      <div class="absolute inset-0 bg-black/30"></div>

      <!-- Gradient overlays for text readability -->
      <div
        class="absolute inset-0"
        style="background: linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.08) 45%, transparent 70%), linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.15) 100%);"
      />
    </div>

    <!-- Centered Call to Action Copywriting -->
    <div class="relative z-10 h-full flex flex-col items-center justify-center  px-6 text-center gap-8">
      
      <!-- Text Block -->
      <div class="flex flex-col items-center gap-[18px] max-w-[800px] w-full ">
        <p
          class="text-[#F5F5F7] font-normal text-[56px] leading-[1.2] tracking-[-0.5px]  whitespace-nowrap max-[720px]:whitespace-normal"
        >
          Empowering our Students to <strong class="font-bold">Learn &amp; Earn</strong>
        </p>

        <p
          class="text-[24px] leading[1.5] text-[#ECEDF4] max-w-[800px] font-[400px]"
        >
          Ambition Guru College fosters innovation, collaboration, and growth, empowering students with knowledge and opportunities.
        </p>

        <NuxtLink
          to="/about"
          class="inline-flex items-center justify-center mt-6 px-8 py-3 border border-[#ECEDF4] rounded-[8px] text-[16px] font-bold text-white no-underline bg-transparent tracking-[0.2px] transition-all duration-300 hover:bg-white hover:text-[#1c2230] hover:scale-[1.02] active:scale-[0.98] shadow-sm"
        >
          Explore More
        </NuxtLink>
      </div>

      <!-- Scrolling double white chevrons -->
      <div
        aria-label="Scroll down"
        class="absolute bottom-[10px] left-1/2 -translate-x-1/2 flex flex-col items-center z-10 animate-bounce select-none cursor-pointer group"
        @click="scrollDown"
      >
<img
  src="assets/img/Red down arrows 2.png"
  class="transition-transform duration-300 group-hover:scale-110
         [filter:brightness(0)_invert(1)]
         group-hover:[filter:brightness(0)_saturate(100%)_invert(34%)_sepia(98%)_saturate(1700%)_hue-rotate(205deg)_brightness(97%)_contrast(101%)]"
/>
      </div>
      
    </div>
  </section>

  <!-- Dynamic Category Columns — below the fold -->
  <div
    ref="belowFold"
    class="grid shadow-lg"
    :style="`grid-template-columns: repeat(${categories.length || 2}, minmax(0, 1fr));`"
  >
    <div
      v-for="(cat, catIndex) in categories"
      :key="cat.id"
      class="flex justify-between gap-4 px-[20px] pt-[24px] transition duration-300 relative group min-h-[140px]"
      :class="catIndex % 2 === 0 ? 'bg-[#e6edf8] text-[#292B3A]' : 'bg-[#2d3243] text-white'"
    >
      <div class="flex flex-col gap-[6px]">
        <!-- Abbreviations row with clickable links separated by | -->
        <p class="m-0 leading-none font-medium text-[28px] flex items-center select-none flex-wrap gap-x-1">
          <template v-for="(course, idx) in cat.courses" :key="course.id">
            <NuxtLink
              :to="`/programs/${course.slug}`"
              class="text-[40px] transition-colors duration-200 hover:text-[#0088FF]"
              :class="catIndex % 2 === 0 ? 'text-[#292B3A]' : 'text-[#FFFFFF]'"
            >
              {{ course.abbreviation }}
            </NuxtLink>
            <!-- Separator — not a link -->
            <span
              v-if="idx < cat.courses.length - 1"
              class="mx-2 font-medium text-[40px] font-sans select-none pointer-events-none"
              :class="catIndex % 2 === 0 ? 'text-[#292B3A]' : 'text-white'"
            >|</span>
          </template>
        </p>
        <!-- Category name below -->
        <p
          class="m-0 text-[24px] font-normal tracking-wide mt-1"
          :class="catIndex % 2 === 0 ? 'text-[#292B3A]' : 'text-white'"
        >
          {{ cat.name }}
        </p>
      </div>
    </div>

    <!-- Fallback when no categories yet (keeps layout intact) -->
    <template v-if="categories.length === 0">
      <!-- Column 1: IT (BSc.CSIT | BCA) -->
      <div
        class="flex justify-between gap-4 px-[20px] pt-[24px] bg-[#e6edf8] text-[#292B3A] transition duration-300 relative group min-h-[140px]"
      >
        <div class="flex flex-col gap-[6px]">
          <p class="m-0 leading-none font-medium text-[28px] text-[#292B3A] flex items-center select-none">
            <NuxtLink
              to="/programs/bsc-csit"
              class="text-[#292B3A] text-[40px] hover:text-[#0088FF] transition-colors duration-200"
            >BSc.CSIT</NuxtLink>
            <span class="mx-2 text-[#292B3A] font-medium text-[40px] font-sans">|</span>
            <NuxtLink
              to="/programs/bca"
              class="text-[#292B3A] text-[40px] hover:text-[#0088FF] transition-colors duration-200"
            >BCA</NuxtLink>
          </p>
          <p class="m-0 text-[24px] text-[#292B3A] font-normal tracking-wide mt-1">
            Information Technology
          </p>
        </div>
      </div>
      <!-- Column 2: Management (BBA | MBA) -->
      <div
        class="flex pt-[24px] justify-between gap-4 px-5 bg-[#2d3243] text-white transition duration-300 relative group min-h-[140px]"
      >
        <div class="flex flex-col gap-[6px]">
          <p class="m-0 leading-none text-[20px] text-gray-400 font-medium tracking-wider uppercase">
            <NuxtLink to="/programs/bba" class="hover:text-[#0088ff] text-[40px] font-[500px] text-[#FFFFFF] transition-colors duration-200">BBA</NuxtLink>
            <span class="mx-2 text-white font-medium text-[40px]">|</span>
            <NuxtLink to="/programs/mba" class="hover:text-[#0088ff] text-[#FFFFFF] text-[40px] font-[500px] transition-colors duration-200">MBA</NuxtLink>
          </p>
          <h2 class="m-0 leading-none font-normal text-[24px] text-white tracking-wide select-none mt-1">
            Management
          </h2>
        </div>
      </div>
    </template>
  </div>

  <!-- Centered Bottom Affiliation Bar -->
  <div class="bg-black py-[8px] px-6 text-center select-none border-t border-white/5">
    <p class="m-0 text-[13px] md:text-[24px] font-bold text-white tracking-[0.5px]">
      Affiliated to Rajarshi Janak University
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
const { $api } = useNuxtApp();

const videoSrc = "/AGVideo.mp4";
const videoRef = ref<HTMLVideoElement | null>(null);
const belowFold = ref<HTMLElement | null>(null);

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.play().catch(() => {});
  }
});

function scrollDown() {
  if (belowFold.value) {
    const top = belowFold.value.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: top - 67, 
      behavior: 'smooth'
    });
  }
}

/** Categories with their courses, fetched from /site/course-categories */
const categories = ref<Array<{
  id: number
  name: string
  courses: Array<{ id: number; abbreviation: string; slug: string }>
}>>([])

const fetchCategories = async () => {
  try {
    const res = await $api.get('/site/course-categories')
    categories.value = res.data.data ?? []
  } catch (error) {
    console.error('Error fetching course categories:', error)
  }
}

onMounted(() => {
  fetchCategories()
})
</script>