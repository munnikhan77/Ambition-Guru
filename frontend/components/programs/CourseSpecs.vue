<template>
  <section class="bg-white py-16 md:py-20 w-full overflow-hidden animate-fade-in">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16">

      <!-- 2-Column Grid of Individual Spec Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <template v-for="(spec, index) in items" :key="index">
          <div class="flex items-start gap-5 px-6 py-6  border-[#DEEAFB] rounded-[14px] bg-white shadow-md w-full">
            <!-- Icon Box -->
            <div class="flex-shrink-0 mt-[2px] w-10 h-10 rounded-[10px] bg-[#f3f4f6] flex items-center justify-center">
              <component :is="iconMap[spec.label] || IconDefault" class="w-5 h-5 text-[#374151]" />
            </div>
            <!-- Label + Value -->
            <div class="flex flex-col min-w-0">
              <span class="text-[24px] font-semibold text-[#111827] leading-snug mb-[5px]">{{ spec.label }}</span>
              <span class="text-[16px] text-[#1D1D1F] font-medium leading-relaxed  decoration-[#1D1D1F] ">{{ spec.value }}</span>
            </div>
          </div>
        </template>
      </div>

      <!-- Course Structure: full-width card below the grid -->
      <div class="mt-4 border border-[#e5e7eb] rounded-[14px] bg-white shadow-[0_2px_12px_0_rgba(0,0,0,0.07)] flex flex-col sm:flex-row justify-between items-start gap-6 px-6 py-4 w-full" v-if="props.pdfLink">
        <div class="flex items-center gap-5 flex-1">
          <div class="flex-shrink-0 w-10 h-10 rounded-[10px] bg-[#f3f4f6] flex items-center justify-center">
            <svg class="w-5 h-5 text-[#374151]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="text-[15px] font-bold text-[#111827] leading-snug mb-1">Course Structure</span>
            <span class="text-[13.5px] text-[#6b7280]">Scan or download PDF</span>
          </div>
        </div>


        <div class="flex items-start gap-4 flex-shrink-0">
          <a
          :href="pdfLink"
          :download="pdfFileName"
          :aria-busy="isDownloading"
          @click.prevent="downloadPdf"
          class="inline-flex items-center gap-2 border border-[#d1d5db] bg-white hover:bg-[#f9fafb] text-[#111827] text-[13px] font-medium px-4 py-[9px] rounded-[8px] transition active:scale-[0.98] whitespace-nowrap shadow-sm"
          >
          {{ isDownloading ? 'Downloading...' : 'Download PDF' }}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
          </a>

          <span class="text-[13px] font-semibold text-gray-500 mt-[10px]">OR</span>

          <img
              v-if="qrDataUrl"
              :src="qrDataUrl"
              alt="QR Code to download PDF"
              class="w-[110px] h-[110px] object-contain"
          />

        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { h, ref, computed, watch, onMounted, type Component } from "vue";
import QRCode from "qrcode";

interface SpecItem {
  label: string;
  value: string;
}

const props = withDefaults(
  defineProps<{
    items: SpecItem[];
    pdfLink?: string;
  }>(),
  {
    items: () => [],
    pdfLink: "#"
  }
);

const qrDataUrl = ref('');

const generateQR = async () => {
  try {
    // Build full URL from the pdfLink path
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ambitiongurucollege.edu.np';
    const fullUrl = props.pdfLink.startsWith('http') ? props.pdfLink : `${baseUrl}${props.pdfLink}`;
    qrDataUrl.value = await QRCode.toDataURL(fullUrl, {
      width: 160,
      margin: 1,
      color: { dark: '#000000', light: '#ffffff' }
    });
  } catch (err) {
    console.error('QR generation failed:', err);
  }
};

onMounted(generateQR);
watch(() => props.pdfLink, generateQR);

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

const isDownloading = ref(false);

const pdfFileName = computed(() => {
  const last = props.pdfLink.split('/').pop() || 'brochure.pdf';
  const name = last.split('?')[0].split('#')[0];
  return name.toLowerCase().endsWith('.pdf') ? name : `${name || 'brochure'}.pdf`;
});

const downloadPdf = async () => {
  if (isDownloading.value) return;
  isDownloading.value = true;
  try {
    const res = await fetch(`/api/download-pdf?url=${encodeURIComponent(props.pdfLink)}`);
    if (!res.ok) throw new Error('Failed to fetch PDF');
    const blob = await res.blob();

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = pdfFileName.value;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch (err) {
    // Cross-origin or blocked fetch: fall back to a same-tab navigation,
    // which still triggers a browser download for PDF Content-Disposition headers.
    console.error('[download-pdf] proxy failed, falling back to direct URL:', err);
    // window.location.href = props.pdfLink;
    window.open(props.pdfLink, '_blank', 'noopener');
  } finally {
    isDownloading.value = false;
  }
};
</script>
