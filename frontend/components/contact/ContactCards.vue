<template>
  <section class="bg-white py-12 w-full">
    <div class="w-full max-w-[1200px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      
      <!-- Card 1: Phone -->
      <a 
        href="tel:01-5970287"
        class="bg-white rounded-[24px] p-6 border border-[#eef2f6] shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-start"
      >
        <div class="w-12 h-12 rounded-full bg-[#f4f6f8] flex items-center justify-center text-gray-700 mb-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </div>
        <h4 class="text-[17px] font-bold text-[#1a202c] mb-1">
          Phone
        </h4>
        <span class="text-gray-500 text-[14px] font-semibold underline hover:text-[#3b82f6] transition-colors">
          01-5970287
        </span>
      </a>

      <!-- Card 2: Location -->
      <div 
        class="bg-white rounded-[24px] p-6 border border-[#eef2f6] shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-start"
      >
        <div class="w-12 h-12 rounded-full bg-[#f4f6f8] flex items-center justify-center text-gray-700 mb-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <h4 class="text-[17px] font-bold text-[#1a202c] mb-1">
          Location
        </h4>
        <span class="text-gray-500 text-[14px] font-semibold underline">
          Putalisadak, Kathmandu
        </span>
      </div>

      <!-- Card 3: Email -->
      <a 
        href="mailto:info@ambitiongurucollege.edu.np"
        class="bg-white rounded-[24px] p-6 border border-[#eef2f6] shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-start"
      >
        <div class="w-12 h-12 rounded-full bg-[#f4f6f8] flex items-center justify-center text-gray-700 mb-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </div>
        <h4 class="text-[17px] font-bold text-[#1a202c] mb-1">
          Email
        </h4>
        <span class="text-gray-500 text-[14px] font-semibold underline hover:text-[#3b82f6] transition-colors break-all text-left">
          info@ambitiongurucollege.edu.np
        </span>
      </a>

    </div>
  </section>
</template>

<script setup lang="ts">
// Simple static cards
</script>
