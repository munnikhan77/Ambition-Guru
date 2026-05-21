<template>
  <section class="bg-[#fcfdfe] py-16 md:py-24 overflow-hidden w-full">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8">
      
      <!-- Specs Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        
        <!-- Individual Spec Cards -->
        <div 
          v-for="(spec, index) in items" 
          :key="index"
          class="bg-white rounded-[24px] p-6 border border-[#eef2f6] shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4"
        >
          <!-- Spec Icon -->
          <div class="w-12 h-12 shrink-0 rounded-full bg-[#f4f6f8] flex items-center justify-center text-[#1a202c]">
            <component :is="spec.icon" class="w-5 h-5" />
          </div>

          <!-- Spec Details -->
          <div class="flex-grow">
            <h4 class="text-[17px] font-bold text-[#1a202c] mb-1">
              {{ spec.label }}
            </h4>
            <p class="text-gray-500 text-[14px] leading-relaxed cursor-text hover:text-[#3b82f6] transition-colors">
              {{ spec.value }}
            </p>
          </div>
        </div>

        <!-- Full Width Course Structure Card -->
        <div class="md:col-span-2 bg-white rounded-[24px] p-6 md:p-8 border border-[#eef2f6] shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.04)] transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <!-- Card details -->
          <div class="flex items-start gap-4 w-full md:w-auto">
            <div class="w-12 h-12 shrink-0 rounded-full bg-[#f4f6f8] flex items-center justify-center text-[#1a202c]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V3A2.5 2.5 0 0 1 6.5 0.5H20v16.5H6.5a2.5 2.5 0 0 0-2.5 2.5z"/>
              </svg>
            </div>
            <div>
              <h4 class="text-[17px] font-bold text-[#1a202c] mb-1">
                Course Structure
              </h4>
              <p class="text-gray-400 text-[13px] tracking-wide uppercase">
                Scan or download PDF
              </p>
            </div>
          </div>

          <!-- Download PDF button & QR code integration -->
          <div class="flex flex-col sm:flex-row items-center gap-6 md:gap-10 w-full md:w-auto justify-end">
            <!-- Button -->
            <a 
              href="#"
              download
              class="flex items-center gap-2 border border-gray-300 text-gray-700 text-[13px] font-semibold px-6 py-3 rounded-[12px] hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
            >
              Download PDF
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <polyline points="19 12 12 19 5 12"></polyline>
              </svg>
            </a>

            <!-- OR divider -->
            <span class="text-gray-400 font-bold text-[13px] uppercase">
              OR
            </span>

            <!-- Crisp styled QR code -->
            <div class="p-2 border border-gray-100 rounded-[16px] bg-white shadow-sm flex items-center justify-center">
              <svg width="84" height="84" viewBox="0 0 29 29" class="text-black fill-current">
                <!-- QR Code Grid Mockup -->
                <path d="M0 0h7v7H0zm1 1v5h5V1zm8 0h3v1H9zm4 0h1v1h-1zm2 0h1v1h-1zm2 0h3v1h-3zm4 0h3v7h-3zm1 1v5h1V2zm-9 1h1v1H9zm2 0h2v1h-2zm2 0h1v1h-1zm2 0h1v2h-1zm-9 2h1v1H9zm2 0h1v1h-1zm2 0h1v1h-1zm8 3h1v1h-1zm2 0h1v1h-1zm-21 1h7v7H0zm1 1v5h5v-5zm16 0h1v1h-1zm2 0h2v1h-2zm-10 1h2v1h-2zm4 0h1v2h-1zm2 0h1v1h-1zm-8 1h1v1H9zm2 0h2v1h-2zm5 1h1v2h-1zm2 0h1v1h-1zm-10 1h1v1H9zm3 0h1v1h-1zm6 0h2v1h-2zm-5 1h1v1h-1zm3 0h2v1h-2zm3 0h1v1h-1z"/>
              </svg>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { h, type Component } from "vue";

// Standard solid customizable svg wrappers
const BookIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V3A2.5 2.5 0 0 1 6.5 0.5H20v16.5H6.5a2.5 2.5 0 0 0-2.5 2.5z" })
]);

const AbbrIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("circle", { cx: 12, cy: 12, r: 10 }),
  h("path", { d: "M12 8l4 4-4 4M8 12h8" })
]);

const SchoolIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }),
  h("path", { d: "M6 12v5c3 3 9 3 12 0v-5" })
]);

const FlagIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" }),
  h("line", { x1: 4, y1: 22, x2: 4, y2: 15 })
]);

const ClockIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("circle", { cx: 12, cy: 12, r: 10 }),
  h("polyline", { points: "12 6 12 12 16 14" })
]);

const MonitorIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("rect", { x: 2, y: 3, width: 20, height: 14, rx: 2, ry: 2 }),
  h("line", { x1: 8, y1: 21, x2: 16, y2: 21 }),
  h("line", { x1: 12, y1: 17, x2: 12, y2: 21 })
]);

const SettingsIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("circle", { cx: 12, cy: 12, r: 3 }),
  h("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })
]);

const BriefcaseIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("rect", { x: 2, y: 7, width: 20, height: 14, rx: 2, ry: 2 }),
  h("path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" })
]);

const UsersIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
  h("circle", { cx: 9, cy: 7, r: 4 }),
  h("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
  h("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
]);

const BuildingIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, [
  h("rect", { x: 4, y: 2, width: 16, height: 20, rx: 2, ry: 2 }),
  h("line", { x1: 9, y1: 22, x2: 9, y2: 16 }),
  h("line", { x1: 15, y1: 22, x2: 15, y2: 16 }),
  h("line", { x1: 9, y1: 16, x2: 15, y2: 16 }),
  h("path", { d: "M8 6h8M8 10h8M8 14h8" })
]);

interface SpecItem {
  icon: Component;
  label: string;
  value: string;
}

// withDefaults(
//   defineProps<{
//     items?: SpecItem[];
//   }>(),
//   {
//     items: () => [
//       {
//         icon: BookIcon,
//         label: "Course Title",
//         value: "Bachelor of Science in Computer Science and Information Technology"
//       },
//       {
//         icon: AbbrIcon,
//         label: "Abbreviation",
//         value: "BSc CSIT"
//       },
//       {
//         icon: SchoolIcon,
//         label: "University",
//         value: "Rajarshi Janak University"
//       },
//       {
//         icon: FlagIcon,
//         label: "Degree Level",
//         value: "Bachelors"
//       },
//       {
//         icon: ClockIcon,
//         label: "Duration",
//         value: "4 years (8 semesters)"
//       },
//       {
//         icon: MonitorIcon,
//         label: "Field",
//         value: "Computer Science & Information Technology"
//       },
//       {
//         icon: SettingsIcon,
//         label: "Skills Gained",
//         value: "Programming, Web Development, Software Engineering, Database Management, Networking, Cybersecurity"
//       },
//       {
//         icon: BriefcaseIcon,
//         label: "Career Opportunities",
//         value: "Software Developer, Web Developer, IT Officer, System Analyst, Network Administrator, Cybersecurity Specialist"
//       },
//       {
//         icon: UsersIcon,
//         label: "Learning Approach",
//         value: "Lectures, Lab Sessions, Projects, Internships, Research"
//       },
//       {
//         icon: BuildingIcon,
//         label: "Industry Demand",
//         value: "Software Engineering, AI & Machine Learning, Data Science, Cloud Computing, Cybersecurity"
//       }
//     ]
//   }
// );
</script>
