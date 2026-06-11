<template>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div 
      v-if="isOpen" 
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[3px] select-none"
      @click.self="closeModal"
    >
      
      <!-- Modal Container Card -->
      <transition
        enter-active-class="transition duration-300 ease-out delay-75 transform"
        enter-from-class="opacity-0 scale-95 translate-y-4"
        enter-to-class="opacity-100 scale-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in transform"
        leave-from-class="opacity-100 scale-100 translate-y-0"
        leave-to-class="opacity-0 scale-95 translate-y-4"
      >
        <div class="bg-white rounded-[8px] p-6 max-w-[530px] w-full shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border border-gray-100 flex flex-col gap-4 animate-scale-up">
          
          <!-- Mockup Inside Banner Poster Card -->
          <div class="relative w-full rounded-[6px] border border-gray-200/80 bg-white overflow-hidden flex flex-col pt-6">
            
            <!-- Abstract blue ray background SVG overlay -->
            <div class="absolute inset-0 z-0 pointer-events-none opacity-80">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="grad" cx="50%" cy="55%" r="65%">
                    <stop offset="0%" stop-color="#e0ebfc" stop-opacity="1" />
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="1" />
                  </radialGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#grad)" />
                <!-- Burst rays -->
                <path d="M 200,180 L 0,-20 L 60,-20 Z" fill="#f0f6ff" opacity="0.75" />
                <path d="M 200,180 L 100,-20 L 180,-20 Z" fill="#f0f6ff" opacity="0.6" />
                <path d="M 200,180 L 220,-20 L 300,-20 Z" fill="#f0f6ff" opacity="0.7" />
                <path d="M 200,180 L 340,-20 L 400,-20 Z" fill="#f0f6ff" opacity="0.5" />
                <path d="M 200,180 L 420,40 L 420,100 Z" fill="#f0f6ff" opacity="0.6" />
                <path d="M 200,180 L -20,60 L -20,120 Z" fill="#f0f6ff" opacity="0.65" />
              </svg>
            </div>

            <!-- Top Right Logo -->
            <div class="flex items-center gap-1.5 justify-end px-5 relative z-10">
              <img src="/ambitions.png" class="h-6 w-auto" alt="Ambition Guru Logo"/>
              <div class="text-left shrink-0">
                <div class="text-[9.5px] font-black text-[#153457] leading-none uppercase tracking-wide">Ambition Guru</div>
                <div class="text-[8px] font-bold text-gray-500 uppercase tracking-widest leading-none mt-0.5">College</div>
              </div>
            </div>

            <!-- ADMISSION Heading -->
            <h3 class="text-[#153457] font-black text-[36px] leading-none tracking-wider text-center mt-4 uppercase relative z-10">
              Admission
            </h3>

            <!-- OPEN Huge Outline Banner -->
            <h2 class="huge-outline-text font-black text-[62px] leading-none text-center select-none tracking-[6px] mt-1.5 uppercase relative z-10">
              Open
            </h2>

            <!-- Student Overlap Image (Height Increased) -->
            <div class="relative w-full h-[230px] flex justify-center mt-[-10px] z-10">
              <img 
                src="/avatar_3.png" 
                class="h-full w-auto object-contain object-bottom transform hover:scale-[1.03] transition-transform duration-500" 
                alt="Ambition student with laptop"
              />
            </div>

            <!-- Solid Navy Join MBA Banner -->
            <div class="bg-[#153457] py-4 px-5 text-white flex justify-between items-center z-20 shadow-md relative">
              <div class="text-left">
                <div class="italic font-serif text-[14px] leading-none text-white/95 font-medium">Join</div>
                <div class="font-extrabold text-[30px] leading-none tracking-wide text-white mt-1">MBA</div>
              </div>
              <div class="bg-white px-4 py-2 rounded-[3px] text-center select-none min-w-[95px]">
                <div class="font-black text-[17px] text-[#153457] leading-none">2 YEAR</div>
                <div class="font-bold text-[8.5px] text-[#153457] tracking-wider leading-none mt-1">PROGRAM</div>
              </div>
            </div>

            <!-- Bottom Contact Strip Info with vertical separators -->
            <div class="bg-[#232735] text-white/90 py-3 px-2 text-[8px] sm:text-[9.5px] font-semibold flex justify-center items-center gap-2 z-20 select-none">
              <span class="flex items-center gap-1.5 shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                ambitiongurucollege.edu.np
              </span>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Putalisadak, Kathmandu
              </span>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                01-5970287
              </span>
            </div>

          </div>

          <!-- Bottom Dialog Buttons Layout (Aligned Bottom-Right as per Mockup) -->
          <div class="flex items-center justify-end gap-3 w-full mt-2">
            <button 
              class="bg-[#e5e7eb] hover:bg-gray-300 text-[#1f2937] text-[13px] font-bold px-5 py-2.5 rounded-[6px] active:scale-[0.97] transition-all duration-150 cursor-pointer"
              @click="closeModal"
            >
              Close
            </button>
            <button 
              class="bg-[#0088ff] hover:bg-[#0077ee] text-white text-[13px] font-bold px-5 py-2.5 rounded-[6px] active:scale-[0.97] transition-all duration-150 cursor-pointer shadow-md"
              @click="handleApply"
            >
              Apply Now
            </button>
          </div>

        </div>
      </transition>

    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter, useState } from "#imports";

const router = useRouter();
const isOpen = ref(false);

const closeModal = () => {
  isOpen.value = false;
};

const handleApply = () => {
  closeModal();
  router.push("/apply");
};

// useState is preserved during client-side navigation but resets on hard reload
const hasSeenModal = useState('hasSeenAdmissionModal', () => false);

onMounted(() => {
  if (!hasSeenModal.value) {
    setTimeout(() => {
      isOpen.value = true;
      hasSeenModal.value = true;
    }, 800);
  }
});
</script>

<style scoped>
.huge-outline-text {
  color: white;
  -webkit-text-stroke: 3.5px #153457;
  text-shadow: 0 4px 12px rgba(21, 52, 87, 0.08);
}
</style>
