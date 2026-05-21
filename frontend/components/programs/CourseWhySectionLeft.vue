<template>
  <section class="bg-white py-16 md:py-24 overflow-hidden w-full">
    <div class="web-container max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row items-center gap-12 md:gap-20">

      <!-- Left Column: Image — slides in from the left -->
      <div
        ref="imgCol"
        class="flex-1 w-full flex justify-center relative slide-wrap"
        :class="visible ? 'slide-in' : 'slide-out-left'"
      >
        <div class="relative inline-block">
          <!-- Main phone / visual image -->
          <img
            :src="image"
            :alt="imageAlt || title"
            class="w-[260px] sm:w-[300px] md:w-[340px] lg:w-[380px] object-contain drop-shadow-2xl"
          />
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
import { ref, onMounted, onUnmounted } from 'vue'

withDefaults(
  defineProps<{
    title?: string
    description?: string
    image?: string
    imageAlt?: string
  }>(),
  {
    title: 'Why B.Sc.CSIT Course in Nepal?',
    description:
      'The B.Sc.CSIT program in Nepal is designed for students who have completed their +2 levels or A-levels who has a strong background in science and mathematics and who want to pursue a career in the IT field. This four-year program covers key areas such as Networking, Artificial Intelligence, Software Development, Database Management, and Programming, offering a comprehensive foundation in computing and information technology. The curriculum provides a balance of theoretical knowledge and hands-on experience, ensuring students are well-prepared for the rapidly evolving IT industry.',
    image: '/phone.png',
    imageAlt: '',
  }
)

const imgCol = ref<HTMLElement | null>(null)
const visible = ref(false)

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { threshold: 0.2 }
  )
  if (imgCol.value) observer.observe(imgCol.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
.slide-wrap {
  transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Initial state — hidden, shifted left */
.slide-out-left {
  opacity: 0;
  transform: translateX(-80px);
}

/* Visible state — in place */
.slide-in {
  opacity: 1;
  transform: translateX(0);
}
</style>
