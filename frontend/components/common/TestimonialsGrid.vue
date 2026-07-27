<template>
  <section class="bg-white">
    <div class="web-container">
   <h2 class="text-center text-[28px] md:text-[36px] font-[42px]  mb-10 md:mb-12 text-[#292B3A]">
        {{ title }}
      </h2>

      <!-- Loading -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="n in 6" :key="n" class="animate-pulse rounded-[24px] border border-gray-100 p-6 lg:p-8">
          <div class="h-14 w-14 rounded-full bg-gray-100" />
          <div class="mt-6 h-3 w-full rounded bg-gray-100" />
          <div class="mt-2 h-3 w-5/6 rounded bg-gray-100" />
          <div class="mt-2 h-3 w-2/3 rounded bg-gray-100" />
          <div class="mt-6 h-3 w-1/3 rounded bg-gray-100" />
        </div>
      </div>

      <!-- Empty -->
      <div v-else-if="!testimonials.length" class="py-10 text-center text-[15px] text-gray-500">
        No testimonials available yet.
      </div>

      <!-- Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(item, index) in testimonials"
          :key="item.id"
          class="relative flex flex-col rounded-[24px] border border-gray-100 bg-white p-6 lg:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.05)] cursor-pointer transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)]"
          @click="openDialog(index)"
        >
          <div class="flex items-start justify-between">
            <img
              :src="item.image"
              :alt="item.student_name"
              class="h-14 w-14 rounded-full object-cover bg-gray-100"
              loading="lazy"
            />
            <svg class="h-6 w-6 text-gray-300" viewBox="0 0 28 24" fill="currentColor">
              <path d="M12.288 0V4.224C9.5232 5.0688 8.1408 6.528 8.1408 8.6016C8.1408 9.3696 8.448 10.1376 9.0624 10.9056C9.6768 11.6736 10.5984 12.3648 11.8272 12.9792L8.7552 23.1168H0L3.9936 9.2928C4.608 7.2192 5.6832 5.376 7.2192 3.7632C8.7552 2.1504 10.4448 0.896 12.288 0ZM27.648 0V4.224C24.8832 5.0688 23.5008 6.528 23.5008 8.6016C23.5008 9.3696 23.808 10.1376 24.4224 10.9056C25.0368 11.6736 25.9584 12.3648 27.1872 12.9792L24.1152 23.1168H15.36L19.3536 9.2928C19.968 7.2192 21.0432 5.376 22.5792 3.7632C24.1152 2.1504 25.8048 0.896 27.648 0Z" />
            </svg>
          </div>

          <p class="mt-5 flex-1 text-[14px] leading-[1.8] text-gray-600 line-clamp-4">
            "{{ item.testimonial }}"
          </p>

          <div class="mt-6">
            <p class="text-[13px] font-bold uppercase tracking-wide text-gray-900">
              {{ item.student_name }}
            </p>
            <p class="text-[13px] text-primary-500">
              {{ item.student_designation }}
            </p>
          </div>

          <div class="absolute bottom-6 right-6 text-gray-300">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="lastPage > 1" class="mt-12 flex flex-wrap items-center justify-center gap-2">
        <button
          class="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-[14px] font-medium transition-colors"
          :class="currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Previous
        </button>

        <template v-for="(p, idx) in pageItems" :key="idx">
          <span v-if="p === '...'" class="w-8 text-center text-[14px] text-gray-400">...</span>
          <button
            v-else
            class="h-9 w-9 rounded-full text-[14px] font-medium transition-colors"
            :class="p === currentPage ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'"
            @click="goToPage(p)"
          >
            {{ p }}
          </button>
        </template>

        <button
          class="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-[14px] font-medium transition-colors"
          :class="currentPage === lastPage ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'"
          :disabled="currentPage === lastPage"
          @click="goToPage(currentPage + 1)"
        >
          Next
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Detail modal -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div
          v-if="dialogIndex !== null"
          class="modal-backdrop"
          @click.self="closeDialog"
          role="dialog"
          aria-modal="true"
        >
          <div class="modal-container">
            <button class="modal-close" @click="closeDialog" aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <button class="modal-nav modal-nav--prev" @click="prevTestimonial" aria-label="Previous testimonial">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <Transition name="card-slide" mode="out-in">
              <div class="modal-card" :key="dialogIndex">
                <div class="modal-quote-icon">
                  <svg width="40" height="34" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.288 0V4.224C9.5232 5.0688 8.1408 6.528 8.1408 8.6016C8.1408 9.3696 8.448 10.1376 9.0624 10.9056C9.6768 11.6736 10.5984 12.3648 11.8272 12.9792L8.7552 23.1168H0L3.9936 9.2928C4.608 7.2192 5.6832 5.376 7.2192 3.7632C8.7552 2.1504 10.4448 0.896 12.288 0ZM27.648 0V4.224C24.8832 5.0688 23.5008 6.528 23.5008 8.6016C23.5008 9.3696 23.808 10.1376 24.4224 10.9056C25.0368 11.6736 25.9584 12.3648 27.1872 12.9792L24.1152 23.1168H15.36L19.3536 9.2928C19.968 7.2192 21.0432 5.376 22.5792 3.7632C24.1152 2.1504 25.8048 0.896 27.648 0Z" fill="#00aaff" opacity="0.18"/>
                  </svg>
                </div>

                <div class="modal-avatar-wrap">
                  <img :src="activeTestimonial!.image" :alt="activeTestimonial!.student_name" class="modal-avatar" />
                  <div class="modal-avatar-ring"></div>
                </div>

                <p class="modal-text">
                  "{{ activeTestimonial!.testimonial }}"
                </p>

                <div class="modal-divider"></div>

                <div class="modal-author">
                  <p class="modal-author-name">{{ activeTestimonial!.student_name }}</p>
                  <p class="modal-author-role">{{ activeTestimonial!.student_designation }}</p>
                </div>

                <div class="modal-dots">
                  <button
                    v-for="(_, i) in testimonials"
                    :key="i"
                    class="modal-dot"
                    :class="{ active: i === dialogIndex }"
                    @click="dialogIndex = i"
                    :aria-label="`Go to testimonial ${i + 1}`"
                  ></button>
                </div>
              </div>
            </Transition>

            <button class="modal-nav modal-nav--next" @click="nextTestimonial" aria-label="Next testimonial">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { useNuxtApp } from "#app";

withDefaults(
  defineProps<{
    title?: string;
  }>(),
  {
    title: "In Their Own Words",
  }
);

interface Testimonial {
  id: number;
  student_name: string;
  student_designation: string | null;
  testimonial: string;
  image: string | null;
}

const { $api } = useNuxtApp();

const testimonials = ref<Testimonial[]>([]);
const loading = ref(true);
const currentPage = ref(1);
const lastPage = ref(1);

const pageItems = computed(() => {
  const last = lastPage.value;
  const current = currentPage.value;

  if (last <= 5) {
    return Array.from({ length: last }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, "...", last];
  }
  if (current >= last - 2) {
    return [1, "...", last - 2, last - 1, last];
  }
  return [1, "...", current - 1, current, current + 1, "...", last];
});

const fetchTestimonials = async (page: number) => {
  loading.value = true;
  try {
    const response = await $api.get("/site/testimonials", { params: { page, rowsPerPage: 6 } });
    testimonials.value = response.data.data ?? [];
    currentPage.value = response.data.meta?.current_page ?? page;
    lastPage.value = response.data.meta?.last_page ?? 1;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    testimonials.value = [];
  } finally {
    loading.value = false;
  }
};

const goToPage = (page: number) => {
  if (page < 1 || page > lastPage.value || page === currentPage.value) return;
  fetchTestimonials(page);
};

// ── Detail modal ──────────────────────────────────────────────────────
const dialogIndex = ref<number | null>(null);

const activeTestimonial = computed(() =>
  dialogIndex.value !== null ? testimonials.value[dialogIndex.value] : null
);

function openDialog(index: number) {
  dialogIndex.value = index;
  document.body.style.overflow = "hidden";
}

function closeDialog() {
  dialogIndex.value = null;
  document.body.style.overflow = "";
}

function prevTestimonial() {
  if (dialogIndex.value !== null) {
    dialogIndex.value =
      (dialogIndex.value - 1 + testimonials.value.length) % testimonials.value.length;
  }
}

function nextTestimonial() {
  if (dialogIndex.value !== null) {
    dialogIndex.value = (dialogIndex.value + 1) % testimonials.value.length;
  }
}

function onKeydown(e: KeyboardEvent) {
  if (dialogIndex.value === null) return;
  if (e.key === "Escape") closeDialog();
  if (e.key === "ArrowLeft") prevTestimonial();
  if (e.key === "ArrowRight") nextTestimonial();
}

onMounted(() => {
  fetchTestimonials(1);
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 20, 40, 0.65);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 24px;
}

.modal-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  width: 100%;
  max-width: 860px;
}

.modal-nav {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.25s, transform 0.2s, opacity 0.25s;
  backdrop-filter: blur(4px);
}

.modal-nav:hover {
  background: rgba(0, 170, 255, 0.3);
  border-color: rgba(0, 170, 255, 0.6);
  transform: scale(1.08);
}

.modal-card {
  flex: 1;
  background: #ffffff;
  border-radius: 28px;
  padding: 52px 56px 44px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow:
    0 32px 80px rgba(0, 0, 0, 0.18),
    0 0 0 1px rgba(0, 170, 255, 0.1);
  max-height: 88vh;
  min-height: 400px;
  overflow-y: auto;
}

.modal-quote-icon {
  position: absolute;
  top: 24px;
  left: 28px;
  opacity: 0.7;
}

.modal-avatar-wrap {
  position: relative;
  width: 110px;
  height: 110px;
  margin-bottom: 28px;
}

.modal-avatar {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  position: relative;
  z-index: 1;
}

.modal-avatar-ring {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 2px solid #00aaff;
  opacity: 0.5;
  animation: pulse-ring 2.5s ease-in-out infinite;
}

@keyframes pulse-ring {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.2; transform: scale(1.06); }
}

.modal-text {
  font-size: 16px;
  line-height: 1.85;
  color: #374151;
  max-width: 560px;
  margin-bottom: 28px;
}

.modal-divider {
  width: 48px;
  height: 2px;
  background: linear-gradient(90deg, #00aaff, #0066cc);
  border-radius: 2px;
  margin-bottom: 20px;
}

.modal-author-name {
  font-size: 15px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #1a202c;
  margin-bottom: 4px;
}

.modal-author-role {
  font-size: 13px;
  color: #6b7280;
}

.modal-dots {
  display: flex;
  gap: 8px;
  margin-top: 28px;
}

.modal-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #d1d5db;
  border: none;
  cursor: pointer;
  transition: background 0.25s, transform 0.25s;
}

.modal-dot.active {
  background: #00aaff;
  transform: scale(1.3);
}

.modal-close {
  position: absolute;
  top: -14px;
  right: -14px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  border: 1.5px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s, transform 0.2s;
  z-index: 10;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.modal-close:hover {
  color: #ef4444;
  border-color: #ef4444;
  transform: rotate(90deg);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.card-slide-enter-active,
.card-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.card-slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.card-slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

@media (max-width: 640px) {
  .modal-card {
    padding: 36px 24px 32px;
  }
  .modal-nav {
    width: 40px;
    height: 40px;
  }
  .modal-container {
    gap: 10px;
  }
  .modal-text {
    font-size: 15px;
  }
}
</style>
