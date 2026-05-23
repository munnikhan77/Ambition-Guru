<template>
  <section class="bg-[#fbfcfd] pb-20 md:pb-28 w-full overflow-hidden animate-fade-in">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16">
      
      <!-- Unified Spec Table Container -->
      <div class="w-full border border-gray-200/80 rounded-[12px] overflow-hidden shadow-[0_6px_30px_rgba(0,0,0,0.015)]">
        
        <!-- Table Header -->
        <div class="bg-[#0088ff] text-white text-[14.5px] font-bold px-6 py-4.5 tracking-wider uppercase select-none">
          Course Details
        </div>
        
        <!-- Table Body -->
        <div class="flex flex-col">
          <!-- Dynamically Rendered Spec Rows -->
          <div 
            v-for="(spec, index) in items" 
            :key="index"
            class="flex flex-col sm:flex-row border-b border-gray-200/70"
          >
            <!-- Label Column -->
            <div class="w-full sm:w-1/3 min-w-[200px] bg-[#f9fafc] sm:border-r border-gray-200/70 px-6 py-4.5 text-[13.5px] font-bold text-[#1c2230] select-none flex items-center">
              {{ spec.label }}
            </div>
            <!-- Value Column -->
            <div class="w-full sm:w-2/3 bg-white px-6 py-4.5 text-[13.5px] md:text-[14px] text-[#5c6a7c] font-medium leading-relaxed flex items-center">
              {{ spec.value }}
            </div>
          </div>

          <!-- Course Structure (PDF Download Button) Row -->
          <div class="flex flex-col sm:flex-row">
            <!-- Label Column -->
            <div class="w-full sm:w-1/3 min-w-[200px] bg-[#f9fafc] sm:border-r border-gray-200/70 px-6 py-4.5 text-[13.5px] font-bold text-[#1c2230] select-none flex items-center">
              Course Structure
            </div>
            <!-- Value Column -->
            <div class="w-full sm:w-2/3 bg-white px-6 py-4.5 flex items-center">
              <a 
                :href="pdfLink"
                target="_blank"
                class="inline-flex items-center gap-2 bg-[#374151] hover:bg-[#1f2937] text-white text-[12px] font-bold px-4 py-2.5 rounded-[6px] active:scale-[0.98] transition-all duration-150 shadow-sm"
              >
                Download PDF
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { type Component } from "vue";

interface SpecItem {
  icon?: Component;
  label: string;
  value: string;
}

withDefaults(
  defineProps<{
    items: SpecItem[];
    pdfLink?: string;
  }>(),
  {
    items: () => [],
    pdfLink: "file:///home/munnikhan/Downloads/Final-MBA-Curriculum-2025%20(6).pdf"
  }
);
</script>
