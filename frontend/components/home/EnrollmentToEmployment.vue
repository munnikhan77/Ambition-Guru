<template>
  <section class="relative overflow-hidden w-full bg-cover bg-center" :style="{ backgroundImage: `url(${backgroundImage})` }">
    <div class="absolute inset-0"></div>

    <div class="web-container px-4 sm:px-8 lg:px-16 relative z-10">

      <!-- Section Title -->
      <p class="text-center text-3xl md:text-[42px] md:leading-[43.2px] text-[#292B3A] mb-8 font-light">
  {{ title }}
         </p>

      <!-- Testimonials Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <div
          v-for="(testimonial, index) in displayedTestimonials"
          :key="testimonial.id || index"
          class="testimonial-card bg-white rounded-[24px] shadow-[0_12px_40px_rgba(0,0,0,0.06)] p-6 lg:p-8 relative flex gap-6 lg:gap-8 transition-all duration-500 cursor-pointer"
          :class="{ 'is-expanded': expandedIndex === index, 'is-visible': visibleCards.has(index) }"
          :style="{ '--delay': `${index * 120}ms` }"
          :ref="el => setCardRef(el, index)"
          @mouseenter="hoveredIndex = index"
          @mouseleave="hoveredIndex = null"
          @click="openDialog(index)"
        >
          <!-- Animated border glow -->
          <div class="card-glow absolute inset-0 rounded-[24px] pointer-events-none transition-opacity duration-300"
               :class="hoveredIndex === index ? 'opacity-100' : 'opacity-0'"></div>

          <!-- Avatar -->
          <div class="shrink-0 pt-2">
            <div class="avatar-wrapper relative">
              <img
                :src="testimonial.image"
                :alt="testimonial.student_name"
                class="w-20 h-20 lg:w-28 lg:h-28 rounded-full object-cover bg-gray-100 transition-transform duration-500"
                :class="hoveredIndex === index ? 'scale-105' : 'scale-100'"
              />
              <!-- Pulse ring on hover -->
              <span
                class="absolute inset-0 rounded-full border-2 border-[#00aaff]/40 transition-all duration-500"
                :class="hoveredIndex === index ? 'scale-110 opacity-100' : 'scale-100 opacity-0'"
              ></span>
            </div>
          </div>

          <!-- Content -->
          <div class="flex flex-col flex-grow min-w-0">
            <!-- Quote Icon with bounce-in -->
            <div class="mb-2 text-[#9da5bc] transition-all duration-300"
                 :class="hoveredIndex === index ? 'text-[#00aaff] -translate-y-1' : ''">
              <svg width="28" height="24" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.288 0V4.224C9.5232 5.0688 8.1408 6.528 8.1408 8.6016C8.1408 9.3696 8.448 10.1376 9.0624 10.9056C9.6768 11.6736 10.5984 12.3648 11.8272 12.9792L8.7552 23.1168H0L3.9936 9.2928C4.608 7.2192 5.6832 5.376 7.2192 3.7632C8.7552 2.1504 10.4448 0.896 12.288 0ZM27.648 0V4.224C24.8832 5.0688 23.5008 6.528 23.5008 8.6016C23.5008 9.3696 23.808 10.1376 24.4224 10.9056C25.0368 11.6736 25.9584 12.3648 27.1872 12.9792L24.1152 23.1168H15.36L19.3536 9.2928C19.968 7.2192 21.0432 5.376 22.5792 3.7632C24.1152 2.1504 25.8048 0.896 27.648 0Z" fill="currentColor"/>
              </svg>
            </div>

            <!-- Testimonial Text (truncated preview) -->
            <div class="overflow-hidden" style="max-height: 120px;">
              <p class="text-[#212529] text-[14px] font-normal lg:text-[16px] leading-[1.8] pr-4">
                "{{ testimonial.testimonial }}"
              </p>
            </div>

            <!-- Fade hint -->
            <div class="h-6 -mt-6 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>

            <!-- Name and Role -->
            <div class="mt-4 lg:mt-6">
              <h4 class="font-bold text-[#292B3A] uppercase text-[12px] lg:text-[15px] tracking-wide mb-1 transition-colors duration-300"
                  :class="hoveredIndex === index ? 'text-[#00aaff]' : ''">
                {{ testimonial.name }} {{ testimonial.student_name }}
              </h4>
              <p class="text-[#646884] text-[12px] lg:text-[13px]">{{ testimonial.role }} {{ testimonial.student_designation }}</p>
            </div>
          </div>

          <!-- Arrow button — opens modal -->
          <div
            class="absolute bottom-6 right-6 transition-all duration-300 z-10"
            :class="hoveredIndex === index ? 'text-[#00aaff]' : 'text-[#9ca3af]'"
            @click.stop="openDialog(index)"
            aria-label="View full testimonial"
          >
          <img src="assets/svgs/Link.png"/>
          </div>
        </div>
      </div>

      <!-- See More Button -->
      <div v-if="isSmallScreen && testimonials.length > 6" class="flex justify-center mb-8">
        <button
          @click="toggleShowAll"
          class="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#0088FF]/30 text-[#0088FF] font-semibold text-sm shadow-[0_4px_12px_rgba(0,136,255,0.08)] hover:shadow-[0_6px_20px_rgba(0,136,255,0.15)] hover:border-[#0088FF] hover:bg-[#0088FF] hover:text-white transition-all duration-300 transform active:scale-95 cursor-pointer"
        >
          <span>{{ showAll ? 'See Less' : 'See More' }}</span>
          <svg
            class="w-4 h-4 transition-transform duration-300"
            :class="{ 'rotate-180': showAll }"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </div>
      <!-- Footer Link -->
      <div class="flex justify-center mt-8">
        <a :href="actionLink" class="group text-[#0088FF] hover:text-[#0088cc] text-[15px] font-medium transition-colors flex items-center gap-2">
          {{ actionText }}
        </a>
      </div>

    </div>

    <!-- ─────────────────────────── MODAL ─────────────────────────── -->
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

            <!-- Close button -->
            <button class="modal-close" @click="closeDialog" aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <!-- Previous arrow -->
            <button
              class="modal-nav modal-nav--prev"
              @click="prevTestimonial"
              aria-label="Previous testimonial"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <!-- Card content -->
            <Transition name="card-slide" mode="out-in">
              <div class="modal-card" :key="dialogIndex">
                <!-- Quote decoration -->
                <div class="modal-quote-icon">
                  <svg width="40" height="34" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.288 0V4.224C9.5232 5.0688 8.1408 6.528 8.1408 8.6016C8.1408 9.3696 8.448 10.1376 9.0624 10.9056C9.6768 11.6736 10.5984 12.3648 11.8272 12.9792L8.7552 23.1168H0L3.9936 9.2928C4.608 7.2192 5.6832 5.376 7.2192 3.7632C8.7552 2.1504 10.4448 0.896 12.288 0ZM27.648 0V4.224C24.8832 5.0688 23.5008 6.528 23.5008 8.6016C23.5008 9.3696 23.808 10.1376 24.4224 10.9056C25.0368 11.6736 25.9584 12.3648 27.1872 12.9792L24.1152 23.1168H15.36L19.3536 9.2928C19.968 7.2192 21.0432 5.376 22.5792 3.7632C24.1152 2.1504 25.8048 0.896 27.648 0Z" fill="#00aaff" opacity="0.18"/>
                  </svg>
                </div>

                <!-- Avatar -->
                <div class="modal-avatar-wrap">
                  <img
                    :src="activeTestimonial!.image"
                    :alt="activeTestimonial!.name"
                    class="modal-avatar"
                  />
                  <div class="modal-avatar-ring"></div>
                </div>

                <!-- Full testimonial text -->
                <p class="modal-text">
                  "{{ activeTestimonial!.testimonial }}"
                </p>

                <!-- Divider -->
                <div class="modal-divider"></div>

                <!-- Name + Role -->
                <div class="modal-author">
                  <p class="modal-author-name">{{ activeTestimonial!.student_name }}</p>
                  <p class="modal-author-role">{{ activeTestimonial!.student_designation }}</p>
                </div>

                <!-- Dot indicators -->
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

            <!-- Next arrow -->
            <button
              class="modal-nav modal-nav--next"
              @click="nextTestimonial"
              aria-label="Next testimonial"
            >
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
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps<{
  title: string
  backgroundImage: string
  actionText?: string
  actionLink: string
  testimonials: Array<any>
}>()

const hoveredIndex = ref<number | null>(null)
const expandedIndex = ref<number | null>(null)
const visibleCards = ref<Set<number>>(new Set())
const cardRefs = ref<(Element | null)[]>([])

const isSmallScreen = ref(false)
const showAll = ref(false)

const handleResize = () => {
  isSmallScreen.value = window.innerWidth < 768
}

const displayedTestimonials = computed(() => {
  if (isSmallScreen.value && !showAll.value) {
    return props.testimonials.slice(0, 6)
  }
  return props.testimonials
})

const toggleShowAll = () => {
  showAll.value = !showAll.value
}

watch(showAll, (newVal) => {
  if (!newVal) {
    const nextSet = new Set<number>()
    visibleCards.value.forEach((index) => {
      if (index < 6) {
        nextSet.add(index)
      }
    })
    visibleCards.value = nextSet
  }
})

// ── Modal state ──────────────────────────────────────────────────────
const dialogIndex = ref<number | null>(null)

const activeTestimonial = computed(() =>
  dialogIndex.value !== null ? props.testimonials[dialogIndex.value] : null
)

function openDialog(index: number) {
  dialogIndex.value = index
  document.body.style.overflow = 'hidden'
}

function closeDialog() {
  dialogIndex.value = null
  document.body.style.overflow = ''
}

function prevTestimonial() {
  if (dialogIndex.value !== null) {
    dialogIndex.value =
      (dialogIndex.value - 1 + props.testimonials.length) % props.testimonials.length
  }
}

function nextTestimonial() {
  if (dialogIndex.value !== null) {
    dialogIndex.value =
      (dialogIndex.value + 1) % props.testimonials.length
  }
}

// Keyboard navigation
function onKeydown(e: KeyboardEvent) {
  if (dialogIndex.value === null) return
  if (e.key === 'Escape') closeDialog()
  if (e.key === 'ArrowLeft') prevTestimonial()
  if (e.key === 'ArrowRight') nextTestimonial()
}

// ── Card visibility (IntersectionObserver) ───────────────────────────
function toggleExpand(index: number) {
  expandedIndex.value = expandedIndex.value === index ? null : index
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  
  handleResize()
  window.addEventListener('resize', handleResize)

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = cardRefs.value.indexOf(entry.target)
        if (entry.isIntersecting && index !== -1) {
          setTimeout(() => {
            visibleCards.value = new Set([...visibleCards.value, index])
          }, index * 120)
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 }
  )

  // Observe any cards that already exist at mount time (rare, but safe)
  cardRefs.value.forEach((el) => {
    if (el) observer?.observe(el)
  })
})

function setCardRef(el: Element | ComponentPublicInstance | null, index: number) {
  const domEl = el as Element | null
  cardRefs.value[index] = domEl

  // NEW: observe as soon as the element actually mounts,
  // regardless of whether testimonials arrived before or after this component mounted
  if (domEl && observer) {
    observer.observe(domEl)
  }
}

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', handleResize)
  observer?.disconnect()
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* ── Entrance animation ─────────────────────────────────────────── */
.testimonial-card {
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 0.55s ease var(--delay, 0ms),
    transform 0.55s ease var(--delay, 0ms),
    box-shadow 0.3s ease,
    background-color 0.3s ease;
}

.testimonial-card.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ── Hover lift ─────────────────────────────────────────────────── */
.testimonial-card:hover {
  transform: translateY(-6px) scale(1.01);
  box-shadow: 0 24px 64px rgba(0, 170, 255, 0.12), 0 8px 24px rgba(0, 0, 0, 0.08);
}

.testimonial-card.is-expanded {
  box-shadow: 0 24px 64px rgba(0, 170, 255, 0.15), 0 8px 24px rgba(0, 0, 0, 0.1);
}

/* ── Border glow layer ──────────────────────────────────────────── */
.card-glow {
  background: transparent;
  box-shadow: inset 0 0 0 1.5px rgba(0, 170, 255, 0.35);
}

/* ══════════════════════════════════════════════════════════════════
   MODAL
══════════════════════════════════════════════════════════════════ */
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

/* ── Nav arrows ─────────────────────────────────────────────────── */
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

.modal-nav:hover:not(:disabled) {
  background: rgba(0, 170, 255, 0.3);
  border-color: rgba(0, 170, 255, 0.6);
  transform: scale(1.08);
}

.modal-nav:disabled {
  opacity: 0.25;
  cursor: not-allowed;
}

/* ── Card ───────────────────────────────────────────────────────── */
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
  min-height: 540px;
  overflow-y: auto;
}

.modal-quote-icon {
  position: absolute;
  top: 24px;
  left: 28px;
  opacity: 0.7;
}

/* ── Avatar ─────────────────────────────────────────────────────── */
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

/* ── Text ───────────────────────────────────────────────────────── */
.modal-text {
  font-size: 16px;
  line-height: 1.85;
  color: #374151;
  max-width: 560px;
  margin-bottom: 28px;
}

/* ── Divider ────────────────────────────────────────────────────── */
.modal-divider {
  width: 48px;
  height: 2px;
  background: linear-gradient(90deg, #00aaff, #0066cc);
  border-radius: 2px;
  margin-bottom: 20px;
}

/* ── Author ─────────────────────────────────────────────────────── */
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

/* ── Detail badges ──────────────────────────────────────────────── */
.modal-details {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
  margin-bottom: 4px;
}

.modal-detail-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  border: 1px solid #dbeafe;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12.5px;
  color: #1e40af;
  font-weight: 500;
  transition: background 0.2s, border-color 0.2s;
}

.modal-detail-item:hover {
  background: #dbeafe;
  border-color: #93c5fd;
}

.modal-detail-icon {
  display: flex;
  align-items: center;
  color: #3b82f6;
  flex-shrink: 0;
}

/* ── Dot indicators ─────────────────────────────────────────────── */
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

/* ── Close button ───────────────────────────────────────────────── */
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

/* ── Modal transition ───────────────────────────────────────────── */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* ── Card slide transition ──────────────────────────────────────── */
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

/* ── Responsive ─────────────────────────────────────────────────── */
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