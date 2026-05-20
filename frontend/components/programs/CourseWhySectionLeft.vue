<template>
  <section class="bg-white py-16 md:py-24 overflow-hidden w-full">
    <div class="w-full max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center gap-12 md:gap-20">
      
      <!-- Left Column: Realistic iOS Mobile Mockup -->
      <div class="flex-1 w-full flex justify-center relative">
        <div class="relative w-[280px] sm:w-[320px] aspect-[9/18.5] bg-[#0c101a] rounded-[48px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.25)] border-[4px] border-[#2d313c]">
          
          <!-- Dynamic Island/Notch -->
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
                <!-- cellular -->
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M2 22h20V2z"/></svg>
                <!-- wifi -->
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/></svg>
                <!-- battery -->
                <div class="w-5 h-2.5 border border-gray-400 rounded-sm p-0.5 flex items-center"><div class="w-3 h-full bg-gray-600 rounded-2xs"></div></div>
              </div>
            </div>

            <!-- Search Bar Mockup -->
            <div class="bg-white rounded-full py-1.5 px-3 shadow-sm border border-gray-100 flex items-center gap-2 mb-4">
              <svg class="text-gray-400" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <span class="text-[11px] text-gray-400">language</span>
            </div>

            <!-- Scrollable UI List inside phone -->
            <div class="flex-grow overflow-y-auto space-y-3 pr-0.5" style="scrollbar-width: none;">
              
              <!-- Bessie Cooper Main Active Call Card -->
              <div class="bg-white rounded-[20px] p-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-start gap-3 relative overflow-hidden">
                <div class="absolute top-3 right-3 w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                <div class="absolute top-3 right-3 w-2 h-2 rounded-full bg-green-500"></div>
                
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" class="w-10 h-10 rounded-full object-cover" />
                <div class="flex-grow">
                  <h4 class="text-[13px] font-bold text-gray-800 leading-tight">Bessie Cooper</h4>
                  <div class="flex items-center gap-1 mt-1 text-[9px] text-gray-400">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    <span>1:00 - 1:30 PM</span>
                  </div>
                  <div class="flex items-center gap-1 mt-1.5">
                    <div class="flex -space-x-1.5">
                      <div class="w-3.5 h-3.5 rounded-full bg-blue-400 border border-white text-[6px] flex items-center justify-center text-white">A</div>
                      <div class="w-3.5 h-3.5 rounded-full bg-pink-400 border border-white text-[6px] flex items-center justify-center text-white">B</div>
                    </div>
                    <span class="text-[9px] text-gray-400 font-semibold ml-1">2,174 participants</span>
                  </div>
                </div>
              </div>

              <!-- Bessie Cooper Second Call Card (Live Indicator) -->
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
                    <span>7:00 - 7:30 PM</span>
                  </div>
                </div>
              </div>

              <!-- Natalie Cooper Card -->
              <div class="bg-white rounded-[20px] p-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-start gap-3">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" class="w-10 h-10 rounded-full object-cover" />
                <div class="flex-grow">
                  <h4 class="text-[13px] font-bold text-gray-800 leading-tight">Natalie Cooper</h4>
                  <div class="flex items-center gap-1 mt-1 text-[9px] text-gray-400">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    <span>1:00 - 1:30 PM</span>
                  </div>
                </div>
              </div>

              <!-- Natalie Cooper Second Card -->
              <div class="bg-white rounded-[20px] p-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-start gap-3">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" class="w-10 h-10 rounded-full object-cover" />
                <div class="flex-grow">
                  <h4 class="text-[13px] font-bold text-gray-800 leading-tight">Natalie Cooper</h4>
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
        </div>
        
        <!-- Subtle floating badges around phone mockup -->
        <div class="absolute top-[20%] -left-4 bg-white rounded-[16px] p-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-100 flex items-center gap-2 transform -rotate-3">
          <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" class="w-6 h-6 rounded-full object-cover" />
          <span class="text-[10px] font-bold text-gray-700">Active user</span>
        </div>
      </div>

      <!-- Right Column: Text content -->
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
