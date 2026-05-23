<template>
  <section class="relative w-full h-screen h-dvh flex flex-col overflow-hidden animate-fade-in">
    
    <!-- Background Video & Dark Overlay -->
    <div class="absolute inset-0 z-0">
      <video
        ref="videoRef"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        class="w-full h-full object-cover object-center"
      >
        <source :src="videoSrc" type="video/mp4" />
      </video>

      <div
        class="absolute inset-0
        bg-[linear-gradient(to_right,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.1)_45%,transparent_70%),linear-gradient(to_bottom,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.25)_50%,rgba(0,0,0,0.65)_100%)]"
      />
    </div>

    <!-- Centered Call to Action Copywriting -->
    <div class="relative z-10 flex-1 flex flex-col items-center justify-center pt-[80px] px-6 pb-6 text-center gap-8">
      
      <!-- Text Block -->
      <div class="flex flex-col items-center gap-[18px] max-w-[800px] w-full mt-[-60px]">
        <h1
          class="text-white font-normal leading-[1.2] tracking-[-0.5px] text-[clamp(24px,4.5vw,52px)] whitespace-nowrap max-[720px]:whitespace-normal"
        >
          Empowering our Students to <strong class="font-bold">Learn &amp; Earn</strong>
        </h1>

        <p
          class="text-[clamp(14px,1.6vw,16px)] leading-[1.8] text-white/85 max-w-[620px] font-medium"
        >
          Ambition Guru College fosters innovation, collaboration, and growth, empowering students with knowledge and opportunities.
        </p>

        <NuxtLink
          to="/about"
          class="inline-flex items-center justify-center mt-3 px-8 py-3 border border-white/65 rounded-[6px] text-[14px] font-semibold text-white no-underline bg-transparent tracking-[0.2px] transition-all duration-300 hover:bg-white hover:text-[#1c2230] hover:scale-[1.02] active:scale-[0.98] shadow-sm"
        >
          Explore More
        </NuxtLink>
      </div>

      <!-- Scrolling double white chevrons -->
      <div
        aria-hidden="true"
        class="absolute bottom-[200px] left-1/2 -translate-x-1/2 flex flex-col items-center z-10 animate-bounce select-none pointer-events-none"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-white opacity-85">
          <polyline points="7 13 12 18 17 13"/>
          <polyline points="7 6 12 11 17 6"/>
        </svg>
      </div>
      
    </div>

    <!-- Double Columns Overlays -->
    <div class="relative z-10 grid grid-cols-2 max-[640px]:grid-cols-1 shrink-0 shadow-lg">
      
      <!-- Column 1: IT (BSc.CSIT | BCA) -->
      <div 
        class="flex items-center justify-between gap-4 px-8 py-10 bg-[#e6edf8] text-[#292B3A] transition duration-300 relative group min-h-[140px]"
      >
        <div class="flex flex-col gap-[6px]">
          <h2 class="m-0 leading-none font-bold text-[28px] md:text-[34px] text-[#292B3A] flex items-center select-none">
            <NuxtLink 
              to="/programs/bsc-csit" 
              class="hover:text-[#0088ff] transition-colors duration-200"
            >
              BSc.CSIT
            </NuxtLink>
            <span class="mx-2 text-[#292B3A]/30 font-light font-sans">|</span>
            <NuxtLink 
              to="/programs/bca" 
              class="text-[#0088ff] hover:text-[#0066cc] transition-colors duration-200"
            >
              BCA
            </NuxtLink>
          </h2>
          <p class="m-0 text-[13.5px] md:text-[14.5px] text-[#292B3A]/60 font-semibold tracking-wide uppercase mt-1">
            Information Technology
          </p>
        </div>

        <NuxtLink 
          to="/programs/bsc-csit" 
          class="shrink-0 flex items-center text-[#292B3A]/80 hover:text-[#0088ff] transition-all duration-300 transform group-hover:translate-x-2"
          aria-label="View IT courses details"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>

      <!-- Column 2: Management (BBA | MBA) -->
      <div 
        class="flex items-center justify-between gap-4 px-8 py-10 bg-[#2d3243] text-white transition duration-300 relative group min-h-[140px]"
      >
        <div class="flex flex-col gap-[6px]">
          <h2 class="m-0 leading-none font-bold text-[28px] md:text-[34px] text-white tracking-wide select-none">
            Management
          </h2>
          <p class="m-0 text-[13.5px] md:text-[14.5px] text-gray-400 font-semibold tracking-wider uppercase mt-1">
            <NuxtLink 
              to="/programs/bba" 
              class="hover:text-white transition-colors duration-200"
            >
              BBA
            </NuxtLink>
            <span class="mx-2 text-gray-600">|</span>
            <NuxtLink 
              to="/programs/mba" 
              class="hover:text-white transition-colors duration-200"
            >
              MBA
            </NuxtLink>
          </p>
        </div>

        <NuxtLink 
          to="/programs/bba" 
          class="shrink-0 flex items-center text-white/80 hover:text-[#0088ff] transition-all duration-300 transform group-hover:translate-x-2"
          aria-label="View Management courses details"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>

    </div>

    <!-- Centered Bottom Affiliation Bar -->
    <div class="relative z-10 bg-black py-[15px] px-6 text-center shrink-0 select-none border-t border-white/5">
      <p class="m-0 text-[13px] md:text-[14.5px] font-bold text-white tracking-[0.5px] uppercase">
        Affiliated to Rajarshi Janak University
      </p>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const videoSrc = "/AGVideo.mp4";
const videoRef = ref<HTMLVideoElement | null>(null);

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.play().catch(() => {});
  }
});
</script>