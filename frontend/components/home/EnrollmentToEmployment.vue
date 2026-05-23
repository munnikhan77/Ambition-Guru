<template>
  <section class="relative py-16 md:py-24 overflow-hidden w-full bg-cover bg-center" :style="{ backgroundImage: `url(${backgroundImage})` }">
    <div class="absolute inset-0 bg-white/70 backdrop-blur-[2px]"></div>

    <div class="w-full px-4 sm:px-8 lg:px-16 relative z-10">

      <!-- Section Title -->
      <h2 class="text-center text-3xl md:text-[42px] text-[#2c3242] mb-12 md:mb-16 font-light">
        {{ title }}
      </h2>

      <!-- Testimonials Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="index"
          class="testimonial-card bg-white rounded-[24px] shadow-[0_12px_40px_rgba(0,0,0,0.06)] p-6 lg:p-8 relative flex gap-6 lg:gap-8 transition-all duration-500 cursor-pointer"
          :class="{ 'is-expanded': expandedIndex === index, 'is-visible': visibleCards.has(index) }"
          :style="{ '--delay': `${index * 120}ms` }"
          :ref="el => setCardRef(el, index)"
          @mouseenter="hoveredIndex = index"
          @mouseleave="hoveredIndex = null"
          @click="toggleExpand(index)"
        >
          <!-- Animated border glow -->
          <div class="card-glow absolute inset-0 rounded-[24px] pointer-events-none transition-opacity duration-300"
               :class="hoveredIndex === index ? 'opacity-100' : 'opacity-0'"></div>

          <!-- Avatar -->
          <div class="shrink-0 pt-2">
            <div class="avatar-wrapper relative">
              <img
                :src="testimonial.avatar"
                :alt="testimonial.name"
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

            <!-- Testimonial Text -->
            <div class="overflow-hidden transition-all duration-500 ease-in-out"
                 :style="{ maxHeight: expandedIndex === index ? '400px' : '120px' }">
              <p class="text-[#374151] text-[14px] lg:text-[15px] leading-[1.8] pr-4">
                "{{ testimonial.text }}"
              </p>
            </div>

            <!-- Fade hint when collapsed -->
            <div
              class="h-6 -mt-6 bg-gradient-to-t from-white to-transparent transition-opacity duration-300 pointer-events-none"
              :class="expandedIndex === index ? 'opacity-0' : 'opacity-100'"
            ></div>

            <!-- Name and Role -->
            <div class="mt-4 lg:mt-6">
              <h4 class="font-bold text-[#1a202c] uppercase text-[12px] lg:text-[13px] tracking-wide mb-1 transition-colors duration-300"
                  :class="hoveredIndex === index ? 'text-[#00aaff]' : ''">
                {{ testimonial.name }}
              </h4>
              <p class="text-[#6b7280] text-[12px] lg:text-[13px]">{{ testimonial.role }}</p>
            </div>
          </div>

          <!-- Expand / Collapse Icon -->
          <button
            class="absolute bottom-6 right-6 transition-all duration-300 z-10"
            :class="hoveredIndex === index ? 'text-[#00aaff]' : 'text-[#9ca3af]'"
            @click.stop="toggleExpand(index)"
          >
            <svg
              width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
              class="transition-transform duration-300"
              :class="expandedIndex === index ? 'rotate-180' : 'rotate-0'"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <polyline :points="expandedIndex === index ? '8 14 12 10 16 14' : '8 10 12 14 16 10'"></polyline>
            </svg>
          </button>
        </div>
      </div>

      <!-- Footer Link -->
      <div class="flex justify-center mt-8">
        <a :href="actionLink" class="group text-[#0088FF] hover:text-[#0088cc] text-[15px] font-medium transition-colors flex items-center gap-2">
          {{ actionText }}
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="transition-transform duration-300 group-hover:translate-x-1"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineProps<{
  title: string
  backgroundImage: string
  actionText: string
  actionLink: string
  testimonials: Array<{
    name: string
    role: string
    text: string
    avatar: string
  }>
}>()

const hoveredIndex = ref<number | null>(null)
const expandedIndex = ref<number | null>(null)
const visibleCards = ref<Set<number>>(new Set())
const cardRefs = ref<(Element | null)[]>([])

function toggleExpand(index: number) {
  expandedIndex.value = expandedIndex.value === index ? null : index
}

function setCardRef(el: Element | ComponentPublicInstance | null, index: number) {
  cardRefs.value[index] = el as Element | null
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = cardRefs.value.indexOf(entry.target)
        if (entry.isIntersecting && index !== -1) {
          // Staggered reveal
          setTimeout(() => {
            visibleCards.value = new Set([...visibleCards.value, index])
          }, index * 120)
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 }
  )

  cardRefs.value.forEach((el) => {
    if (el) observer?.observe(el)
  })
})

onBeforeUnmount(() => {
  observer?.disconnect()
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

/* keep lifted position when expanded too */
.testimonial-card.is-expanded {
  box-shadow: 0 24px 64px rgba(0, 170, 255, 0.15), 0 8px 24px rgba(0, 0, 0, 0.1);
}

/* ── Border glow layer ──────────────────────────────────────────── */
.card-glow {
  background: transparent;
  box-shadow: inset 0 0 0 1.5px rgba(0, 170, 255, 0.35);
}
</style>