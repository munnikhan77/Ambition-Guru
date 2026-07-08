<template>
  <div class="min-h-screen bg-background relative selection:bg-primary-100 selection:text-primary-900">
    <!-- Premium Hero Section -->
    <section class="relative overflow-hidden bg-white border-b border-gray-100 pb-16 pt-32 md:pb-24 md:pt-40 z-10">
      <!-- Decorative Background Elements -->
      <div class="absolute inset-0 pointer-events-none overflow-hidden">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-full opacity-40">
          <div class="absolute -top-24 -right-12 w-96 h-96 bg-primary-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
          <div class="absolute top-12 -left-12 w-96 h-96 bg-secondary-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
          <div class="absolute -bottom-8 left-1/2 -translate-x-1/2 w-96 h-96 bg-tertiary-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        </div>
      </div>

      <div class="web-container relative z-10 !py-0 text-center flex flex-col items-center">
        <!-- Icon -->
        <div 
          v-motion
          :initial="{ opacity: 0, y: 20, scale: 0.9 }"
          :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 600, ease: 'easeOut' } }"
          class="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white"
        >
          <svg class="h-10 w-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>

        <!-- Title -->
        <h1 
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 100, ease: 'easeOut' } }"
          class="text-[36px] font-extrabold tracking-tight text-gray-900 md:text-[56px] leading-[1.1]"
        >
          Privacy Policy
        </h1>
        
        <!-- Description -->
        <p 
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 200, ease: 'easeOut' } }"
          class="mx-auto mt-6 max-w-[680px] text-[18px] leading-relaxed text-gray-500 md:text-[20px]"
        >
          Your trust matters to us. Here's how Ambition Guru College collects, uses, and protects your personal information.
        </p>

        <!-- Last Updated Pill -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 300, ease: 'easeOut' } }"
        >
          <div
            v-if="privacyPolicy?.updated_at"
            class="mt-10 inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white/80 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-gray-600 shadow-sm"
          >
            <div class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-500"></span>
            </div>
            <span>Last updated {{ formatDate(privacyPolicy.updated_at) }}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="relative z-20 -mt-8 md:-mt-12">
      <!-- Loading skeleton -->
      <div v-if="(loading || !hasFetched) && !privacyPolicy" class="web-container">
        <div class="mx-auto max-w-[900px] rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:p-14 animate-pulse">
          <div class="h-8 w-1/3 rounded-lg bg-gray-100 mb-8" />
          <div class="space-y-4">
            <div class="h-4 w-full rounded bg-gray-50" />
            <div class="h-4 w-full rounded bg-gray-50" />
            <div class="h-4 w-5/6 rounded bg-gray-50" />
          </div>
          <div class="h-8 w-1/4 rounded-lg bg-gray-100 mt-12 mb-6" />
          <div class="space-y-4">
            <div class="h-4 w-full rounded bg-gray-50" />
            <div class="h-4 w-full rounded bg-gray-50" />
            <div class="h-4 w-4/6 rounded bg-gray-50" />
          </div>
        </div>
      </div>

      <!-- Error state -->
      <div v-else-if="hasError && !privacyPolicy" class="web-container pb-24 text-center">
        <div class="mx-auto max-w-[500px] rounded-3xl border border-gray-100 bg-white p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-error-50">
            <svg class="h-8 w-8 text-error-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86l-8.18 14.18A1.5 1.5 0 003.4 20.5h17.2a1.5 1.5 0 001.29-2.46L13.71 3.86a1.5 1.5 0 00-2.42 0z" />
            </svg>
          </div>
          <h2 class="text-xl font-bold text-gray-900">Couldn't load the privacy policy</h2>
          <p class="mt-3 text-[16px] text-gray-500">
            Something went wrong while fetching this page. Please try again.
          </p>
          <button
            class="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-[15px] font-semibold text-white transition-all hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5"
            @click="loadPolicy"
          >
            Try again
          </button>
        </div>
      </div>

      <!-- Content -->
      <section v-else-if="privacyPolicy" class="web-container">
        <div class="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 pb-24 lg:grid-cols-[280px_1fr] items-start">
          
          <!-- Mobile TOC -->
          <div v-if="toc.length" class="lg:hidden">
            <details class="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300">
              <summary class="flex cursor-pointer list-none items-center justify-between text-[15px] font-bold text-gray-900">
                On this page
                <svg class="h-5 w-5 text-gray-400 transition-transform duration-300 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <ul class="mt-4 space-y-1.5 border-t border-gray-100 pt-4">
                <li v-for="item in toc" :key="item.id">
                  <button
                    class="w-full rounded-xl px-4 py-2.5 text-left text-[14.5px] transition-colors"
                    :class="activeId === item.id ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'"
                    @click="scrollToSection(item.id)"
                  >
                    {{ item.text }}
                  </button>
                </li>
              </ul>
            </details>
          </div>

          <!-- Desktop TOC -->
          <aside v-if="toc.length" class="hidden lg:block relative">
            <nav class="sticky top-32 rounded-3xl border border-gray-100 bg-white/60 backdrop-blur-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
              <h3 class="mb-5 text-[12px] font-bold uppercase tracking-widest text-gray-400">
                On this page
              </h3>
              <ul class="space-y-1 relative border-l-2 border-gray-100 ml-1">
                <li v-for="item in toc" :key="item.id">
                  <button
                    class="group w-full text-left flex items-center gap-4 px-4 py-2 text-[14px] transition-all duration-300 relative -ml-[2px]"
                    :class="activeId === item.id ? 'text-primary-600 font-semibold' : 'text-gray-500 font-medium hover:text-gray-900'"
                    @click="scrollToSection(item.id)"
                  >
                    <span 
                      class="absolute left-0 top-0 bottom-0 w-[2px] rounded-r-full transition-all duration-300"
                      :class="activeId === item.id ? 'bg-primary-500 scale-y-100' : 'bg-transparent scale-y-0 group-hover:scale-y-100 group-hover:bg-gray-300'"
                    ></span>
                    <span class="truncate block w-full">{{ item.text }}</span>
                  </button>
                </li>
              </ul>
            </nav>
          </aside>

          <!-- Document -->
          <div 
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 700, delay: 400, ease: 'easeOut' } }"
            class="min-w-0 rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:p-14"
          >
            <div
              ref="contentRef"
              class="privacy-content P5-S"
              v-html="privacyPolicy.value"
            />
          </div>
        </div>
      </section>

      <!-- Empty state -->
      <div v-else class="web-container pb-24 text-center">
        <div class="mx-auto max-w-[500px] rounded-3xl border border-gray-100 bg-white p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <p class="text-gray-500 text-[16px]">Privacy policy content is not available right now.</p>
        </div>
      </div>
    </div>

    <!-- Back to top -->
    <Transition name="fade">
      <button
        v-if="showBackToTop"
        class="fixed bottom-8 right-8 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-500/30 transition-all hover:bg-primary-700 hover:-translate-y-1 hover:shadow-xl"
        aria-label="Back to top"
        @click="scrollToTop"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { usePrivacyPolicyStore } from "~/stores/privacypolicy";

const privacyStore = usePrivacyPolicyStore();
const { privacyPolicy, loading } = storeToRefs(privacyStore);

const contentRef = ref<HTMLElement | null>(null);
const toc = ref<{ id: string; text: string }[]>([]);
const activeId = ref("");
const hasError = ref(false);
const hasFetched = ref(false);
const showBackToTop = ref(false);

let observer: IntersectionObserver | null = null;

const formatDate = (dateString?: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const buildToc = async () => {
  await nextTick();
  if (!contentRef.value) return;

  const headings = Array.from(contentRef.value.querySelectorAll("h2, h3"));
  toc.value = headings.map((heading, index) => {
    const id = heading.id || `section-${index}-${slugify(heading.textContent || "")}`;
    heading.id = id;
    return { id, text: heading.textContent || "" };
  });

  observer?.disconnect();
  if (!headings.length) return;

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) activeId.value = visible.target.id;
    },
    { rootMargin: "-110px 0px -70% 0px" }
  );
  headings.forEach((heading) => observer?.observe(heading));
};

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top, behavior: "smooth" });
};

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 480;
};

const loadPolicy = async () => {
  hasError.value = false;
  try {
    await privacyStore.getPrivacyPolicy();
    await buildToc();
  } catch (error) {
    console.error("Failed to load privacy policy:", error);
    hasError.value = true;
  } finally {
    hasFetched.value = true;
  }
};

onMounted(() => {
  loadPolicy();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
  observer?.disconnect();
});

useHead({
  title: "Privacy Policy | Ambition Guru College",
  meta: [
    {
      name: "description",
      content:
        "Learn how Ambition Guru College collects, uses, and protects your personal information.",
    },
  ],
});
</script>

<style scoped>
.privacy-content {
  color: #454f5d; /* text-gray-700 */
}

.privacy-content :deep(h1),
.privacy-content :deep(h2) {
  margin-top: 3rem;
  margin-bottom: 1.25rem;
  font-size: 28px;
  font-weight: 800;
  color: #1d2127; /* text-gray-900 */
  letter-spacing: -0.02em;
  scroll-margin-top: 120px;
  line-height: 1.3;
}

.privacy-content :deep(h1:first-child),
.privacy-content :deep(h2:first-child) {
  margin-top: 0;
}

.privacy-content :deep(h3) {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 22px;
  font-weight: 700;
  color: #2e353e; /* text-gray-800 */
  scroll-margin-top: 120px;
  line-height: 1.4;
}

.privacy-content :deep(p) {
  margin-bottom: 1.5rem;
  line-height: 1.85;
  font-size: 17px;
}

.privacy-content :deep(ul),
.privacy-content :deep(ol) {
  margin: 0 0 1.5rem 1.5rem;
  padding-left: 1rem;
  font-size: 17px;
}

.privacy-content :deep(ul) {
  list-style-type: none;
}

.privacy-content :deep(ul li) {
  position: relative;
}

.privacy-content :deep(ul li::before) {
  content: "";
  position: absolute;
  left: -1.25rem;
  top: 0.65rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #2374e1; /* primary color */
}

.privacy-content :deep(ol) {
  list-style: decimal;
}

.privacy-content :deep(li) {
  margin-bottom: 0.75rem;
  line-height: 1.75;
}

.privacy-content :deep(a) {
  color: #2374e1;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: rgba(35, 116, 225, 0.3);
  transition: all 0.2s ease;
}

.privacy-content :deep(a:hover) {
  color: #1c5db4;
  text-decoration-color: #1c5db4;
}

.privacy-content :deep(strong) {
  font-weight: 700;
  color: #1d2127;
}

.privacy-content :deep(blockquote) {
  margin: 2rem 0;
  border-left: 4px solid #2374e1;
  background: #f8f9fa; /* gray-50 */
  padding: 1.25rem 1.5rem;
  border-radius: 0 12px 12px 0;
  color: #5c6a7c;
  font-style: italic;
  font-size: 18px;
  line-height: 1.75;
}

.privacy-content :deep(blockquote p:last-child) {
  margin-bottom: 0;
}

.privacy-content :deep(table) {
  width: 100%;
  margin: 2rem 0;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #eaedf0;
}

.privacy-content :deep(th),
.privacy-content :deep(td) {
  padding: 1rem 1.25rem;
  text-align: left;
  border-bottom: 1px solid #eaedf0;
}

.privacy-content :deep(th) {
  background: #f8f9fa;
  font-weight: 700;
  color: #2e353e;
  border-bottom: 2px solid #eaedf0;
}

.privacy-content :deep(tr:last-child td) {
  border-bottom: none;
}

.privacy-content :deep(tr:hover td) {
  background: #fbfcfe;
}

.privacy-content :deep(hr) {
  margin: 3rem 0;
  border: none;
  border-top: 1px solid #eaedf0;
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.95);
}
</style>
