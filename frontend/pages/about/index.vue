<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero Section with Light Background -->
    <section class="relative w-full overflow-hidden bg-[#f7f8fc] pt-[80px] pb-12">
      <div class="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row items-center justify-between min-h-[480px]">
        
        <!-- Left Side: Copywriting -->
        <div class="flex-1 py-8 md:py-16 pr-0 md:pr-12 z-10 text-left">
          <h1 class="text-4xl md:text-[56px] text-[#2c3242] font-light leading-tight mb-6">
            Our <strong class="font-bold text-[#1a202c]">College</strong>
          </h1>
          <p class="text-[16px] md:text-[17px] text-[#4b5563] leading-[1.8] max-w-[460px]">
            AG College fosters innovation, collaboration, and growth students with knowledge and opportunities.
          </p>
        </div>

        <!-- Right Side: Student + Floating Cards & Deco -->
        <div class="flex-1 w-full flex items-end justify-center relative min-h-[380px] md:min-h-[450px] mt-8 md:mt-0">
          
          <!-- Faint Hexagonal Emblem in background -->
          <div class="absolute right-0 bottom-0 w-[280px] md:w-[380px] h-[280px] md:h-[380px] opacity-[0.03] select-none pointer-events-none">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <polygon points="100,5 180,50 180,150 100,195 20,150 20,50" fill="none" stroke="#1a202c" stroke-width="4"/>
            </svg>
          </div>

          <!-- Floating Card: Learn and Earn -->
          <div class="absolute top-[10%] left-[5%] bg-white rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.06)] px-5 py-3.5 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-[#f4f5f8] flex items-center justify-center text-[#1a202c]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                </svg>
              </div>
              <div class="flex flex-col">
                <span class="text-[18px] font-bold text-[#1a202c] leading-none mb-0.5" style="font-family: cursive;">Learn</span>
                <span class="text-[13px] text-gray-400 font-light leading-none">and</span>
                <span class="text-[18px] font-bold text-[#1a202c] leading-none mt-0.5" style="font-family: cursive;">Earn</span>
              </div>
            </div>
            
            <!-- Dashed curved pointing arrow -->
            <svg class="absolute -bottom-8 right-2 text-[#1a202c] opacity-60" width="40" height="30" viewBox="0 0 40 30" fill="none">
              <path d="M5 2 Q 22 2 32 20" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>
              <polyline points="28,18 32,20 34,14" stroke="currentColor" stroke-width="1.5" fill="none"/>
            </svg>
          </div>

          <!-- Floating Card: Graduation Cap Icon -->
          <div class="absolute top-[15%] right-[10%] bg-white rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-4.5 z-20 hover:scale-105 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#1a202c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>

          <!-- Student Image -->
          <img
            src="https://images.unsplash.com/photo-1544717302-de2938b70022?auto=format&fit=crop&w=600&q=80"
            alt="Student portrait"
            class="relative z-10 max-h-[380px] md:max-h-[440px] w-auto object-contain object-bottom select-none pointer-events-none"
          />

        </div>

      </div>
    </section>

    <!-- Mission & Vision Section placed dynamically -->
    <MissionVisionSection 
      title="Visionary Goals," 
      highlight="Impactful Mission" 
      :items="missionVisionItems" 
    />

  </div>
</template>

<script setup lang="ts">
import MissionVisionSection from "~/components/about/MissionVisionSection.vue";

useHead({
  title: "Our College | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: "AG College fosters innovation, collaboration, and growth — empowering students with knowledge and opportunities in tech, management, and leadership."
    }
  ]
});

const missionVisionItems = [
  {
    icon: "mission" as const,
    title: "Our Mission",
    quote: '"Affordability & Accessibility"',
    description: "Opening the doors to learning, where every skill can be learned and every learner can grow. Our goal is to empower individuals worldwide to tackle significant challenges."
  },
  {
    icon: "vision" as const,
    title: "Our Vision",
    quote: '"पढ़न र सिक्न" - To learn and grow',
    description: "Breaking barriers with learning that is accessible and affordable, ensuring every ambition becomes achievable."
  }
];
</script>
