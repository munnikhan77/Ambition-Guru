<template>
  <section class="bg-white py-16 md:py-20 w-full overflow-hidden animate-fade-in">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16">

      <!-- 2-Column Grid of Spec Items -->
      <div class="grid grid-cols-1 sm:grid-cols-2 border border-[#e5e7eb] rounded-t-[6px] overflow-hidden">
        <template v-for="(spec, index) in items" :key="index">
          <div
            class="flex items-start gap-5 px-6 py-5"
            :class="{
              'sm:border-r border-[#e5e7eb]': index % 2 === 0,
              'border-b border-[#e5e7eb]': index < items.length - (items.length % 2 === 0 ? 2 : 1)
            }"
          >
            <!-- Icon (plain, no box) -->
            <div class="flex-shrink-0 mt-[2px]">
              <component :is="iconMap[spec.label] || IconDefault" class="w-5 h-5 text-[#6b7280]" />
            </div>
            <!-- Label + Value -->
            <div class="flex flex-col min-w-0">
              <span class="text-[14px] font-bold text-[#111827] leading-snug mb-[3px]">{{ spec.label }}</span>
              <span class="text-[13px] text-[#4b6bfb] font-normal leading-relaxed underline decoration-[#4b6bfb] underline-offset-2">{{ spec.value }}</span>
            </div>
          </div>
        </template>
      </div>

      <!-- Course Structure Row: label | Download PDF | OR | QR Code -->
      <div class="border border-t-0 border-[#e5e7eb] rounded-b-[6px] flex flex-col sm:flex-row items-center overflow-hidden">

        <!-- Left: icon + label + download button -->
        <div class="flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-5 px-6 py-5">
          <!-- Icon + text -->
          <div class="flex items-center gap-5">
            <div class="flex-shrink-0 mt-[2px]">
              <svg class="w-5 h-5 text-[#6b7280]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <div>
              <span class="text-[14px] font-bold text-[#111827] block leading-snug mb-[3px]">Course Structure</span>
              <span class="text-[13px] text-[#4b6bfb] font-normal underline decoration-[#4b6bfb] underline-offset-2">Scan or download PDF</span>
            </div>
          </div>

          <!-- Download PDF button -->
          <a
            :href="pdfLink"
            target="_blank"
            class="inline-flex items-center gap-2 border border-[#d1d5db] bg-white hover:bg-[#f9fafb] text-[#111827] text-[13px] font-medium px-4 py-2 rounded-[6px] transition-all duration-150 shadow-sm active:scale-[0.98] whitespace-nowrap ml-0 sm:ml-4"
          >
            Download PDF
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          </a>
        </div>

        <!-- OR separator -->
        <div class="hidden sm:flex items-center px-5 py-5 text-[13px] font-semibold text-[#9ca3af] tracking-wider select-none">
          OR
        </div>

        <!-- QR Code -->
        <div class="flex items-center px-6 py-4">
          <img
            src="/qr_code.png"
            alt="QR Code to download PDF"
            class="w-[80px] h-[80px] object-contain"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { h, type Component } from "vue";

interface SpecItem {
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
    pdfLink: "#"
  }
);

// SVG icon components mapped to labels
const IconGraduationCap: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }),
      h("path", { d: "M6 12v5c3 3 9 3 12 0v-5" })
    ])
};

const IconTag: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("path", { d: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" }),
      h("line", { x1: "7", y1: "7", x2: "7.01", y2: "7" })
    ])
};

const IconUniversity: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("path", { d: "M3 21h18" }),
      h("path", { d: "M3 7l9-4 9 4" }),
      h("path", { d: "M9 21V7M15 21V7" }),
      h("path", { d: "M5 21V11M19 21V11M12 21V11" })
    ])
};

const IconAward: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("circle", { cx: "12", cy: "8", r: "6" }),
      h("path", { d: "M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" })
    ])
};

const IconClock: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("circle", { cx: "12", cy: "12", r: "10" }),
      h("polyline", { points: "12 6 12 12 16 14" })
    ])
};

const IconLayers: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("rect", { x: "2", y: "3", width: "20", height: "14", rx: "2" }),
      h("line", { x1: "8", y1: "21", x2: "16", y2: "21" }),
      h("line", { x1: "12", y1: "17", x2: "12", y2: "21" })
    ])
};

const IconZap: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("circle", { cx: "12", cy: "12", r: "10" }),
      h("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
      h("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
    ])
};

const IconBriefcase: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("rect", { x: "2", y: "7", width: "20", height: "14", rx: "2", ry: "2" }),
      h("path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" })
    ])
};

const IconBook: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" }),
      h("path", { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" })
    ])
};

const IconTrendingUp: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("polyline", { points: "23 6 13.5 15.5 8.5 10.5 1 18" }),
      h("polyline", { points: "17 6 23 6 23 12" })
    ])
};

const IconDefault: Component = {
  render: () =>
    h("svg", { fill: "none", stroke: "currentColor", "stroke-width": "1.8", viewBox: "0 0 24 24", "stroke-linecap": "round", "stroke-linejoin": "round" }, [
      h("circle", { cx: "12", cy: "12", r: "10" }),
      h("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
      h("line", { x1: "12", y1: "16", x2: "12.01", y2: "16" })
    ])
};

const iconMap: Record<string, Component> = {
  "Course Title": IconGraduationCap,
  "Abbreviation": IconTag,
  "University": IconUniversity,
  "Degree Level": IconAward,
  "Duration": IconClock,
  "Field": IconLayers,
  "Skills Gained": IconZap,
  "Career Opportunities": IconBriefcase,
  "Learning Approach": IconBook,
  "Industry Demand": IconTrendingUp
};
</script>
