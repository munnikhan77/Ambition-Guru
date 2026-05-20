<template>
  <section class="bg-white py-16 md:py-24 overflow-hidden w-full border-t border-gray-100">
    <div class="w-full max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20">
      
      <!-- Right Column: iOS Mobile Mockup with Call Layout -->
      <div class="flex-1 w-full flex justify-center relative">
        <div class="relative w-[280px] sm:w-[320px] aspect-[9/18.5] bg-[#0c101a] rounded-[48px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.25)] border-[4px] border-[#2d313c]">
          
          <!-- Notch -->
          <div class="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-black rounded-full z-30 flex items-center justify-between px-4">
            <div class="w-1.5 h-1.5 rounded-full bg-blue-500/80"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-[#111] border border-gray-800"></div>
          </div>
          
          <!-- Screen Container -->
          <div class="w-full h-full bg-[#f4f7fa] rounded-[38px] overflow-hidden relative flex flex-col pt-8 pb-4 px-4 font-sans select-none">
            
            <!-- Status Bar -->
            <div class="flex justify-between items-center text-[10px] font-bold text-gray-500 px-2 mb-4">
              <span>9:41</span>
              <div class="flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M2 22h20V2z"/></svg>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/></svg>
                <div class="w-5 h-2.5 border border-gray-400 rounded-sm p-0.5 flex items-center"><div class="w-3 h-full bg-gray-600 rounded-2xs"></div></div>
              </div>
            </div>

            <!-- Search bar -->
            <div class="bg-white rounded-full py-1.5 px-3 shadow-sm border border-gray-100 flex items-center gap-2 mb-4">
              <svg class="text-gray-400" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <span class="text-[11px] text-gray-400">language</span>
            </div>

            <!-- Scrollable UI List inside phone -->
            <div class="flex-grow overflow-y-auto space-y-3 pr-0.5" style="scrollbar-width: none;">
              
              <!-- "PeerUp with new people" Feature Card -->
              <div class="bg-white rounded-[24px] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-50 flex flex-col items-center text-center">
                <!-- Group Avatars list -->
                <div class="flex items-center -space-x-2.5 mb-3.5">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" class="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80" class="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" class="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=80&q=80" class="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  <div class="w-8 h-8 rounded-full border-2 border-white bg-blue-500 text-[10px] text-white font-bold flex items-center justify-center">+99</div>
                </div>
                
                <h5 class="text-[13px] font-bold text-gray-800 leading-tight mb-2">PeerUp with new people</h5>
                
                <!-- Start Call Button -->
                <button class="w-full bg-[#3b82f6] hover:bg-blue-600 active:scale-[0.98] text-white text-[11px] font-semibold py-2 rounded-full transition-all duration-150 shadow-[0_4px_12px_rgba(59,130,246,0.3)]">
                  Start Call
                </button>
              </div>

              <!-- Chat List Active User Card -->
              <div class="bg-white rounded-[20px] p-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-start gap-3 relative">
                <span class="absolute top-2.5 right-3 bg-red-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded-full leading-none flex items-center gap-0.5">
                  <span class="w-1 h-1 rounded-full bg-white animate-pulse"></span>
                  LIVE
                </span>
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" class="w-10 h-10 rounded-full object-cover" />
                <div class="flex-grow">
                  <h4 class="text-[13px] font-bold text-gray-800 leading-tight">Bessie Cooper</h4>
                  <div class="flex items-center gap-1 mt-1 text-[9px] text-gray-400">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    <span>1:00 - 1:30 PM</span>
                  </div>
                </div>
              </div>

            </div>

            <!-- Home indicator bar -->
            <div class="w-28 h-1 bg-gray-400 rounded-full mx-auto mt-2"></div>
          </div>
          
          <!-- Floating Green Call Bubble Button anchoring bottom-right -->
          <button class="absolute -right-4 bottom-[20%] w-14 h-14 rounded-full bg-[#10b981] hover:bg-emerald-600 active:scale-95 text-white flex items-center justify-center shadow-[0_8px_25px_rgba(16,185,129,0.4)] border-4 border-white transition-all duration-150 z-30">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </button>
          
        </div>
      </div>

      <!-- Left Column: Text content -->
      <div class="flex-1 text-left">
        <h2 class="text-[28px] md:text-[34px] font-bold text-[#1a202c] leading-snug mb-6">
          {{ title }}
        </h2>
        <p class="text-[15px] md:text-[16px] text-gray-500 leading-[1.8] text-justify">
          {{ description }}
        </p>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    description?: string;
  }>(),
  {
    title: "Why B.Sc.CSIT Course in Nepal?",
    description: "The B.Sc.CSIT program in Nepal is designed for students who have completed their +2 levels or A-levels who has a strong background in science and mathematics and who want to pursue a career in the IT field. This four-year program covers key areas such as Networking, Artificial Intelligence, Software Development, Database Management, and Programming, offering a comprehensive foundation in computing and information technology. The curriculum provides a balance of theoretical knowledge and hands-on experience, ensuring students are well-prepared for the rapidly evolving IT industry."
  }
);
</script>
