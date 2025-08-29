<template>
  <div
    class="lg:px-40"
    style="
      background: linear-gradient(
        1.7deg,
        rgba(254, 248, 243, 0.2) 44.34%,
        rgba(254, 248, 243, 0.9) 119.44%
      );
    "
  >
    <div class="web-container">
      <CallToActionText
        title="What They Say, Says"
        highlight="Everything"
        layout="center"
      />

      <div class="relative flex items-center">
        <!-- Prev Button (outside left) -->
        <button
          class="hidden sm:flex absolute -left-24 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 cursor-pointer rounded-full"
          @click="prevSlide"
        >
          <img
            :src="arrowLeft"
            alt="Previous"
            class="w-10 h-10 sm:w-12 sm:h-12"
          />
        </button>

        <!-- Slider wrapper -->
        <div
          class="overflow-hidden w-full"
          @mouseenter="stopAutoPlay"
          @mouseleave="startAutoPlay"
        >
          <!-- Slider track -->
          <div
            class="flex transition-transform duration-700 ease-in-out"
            :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
          >
            <div
              v-for="(post, i) in posts"
              :key="i"
              class="flex-shrink-0 w-full flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-[56px] pt-6 sm:pt-8 md:pt-10"
            >
              <img
                :src="post.imageSrc"
                alt="post image"
                class="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[300px] lg:h-[300px] xl:w-[350px] xl:h-[350px] mx-auto md:mx-0"
              />
              <div
                class="md:pt-8 lg:pt-16 xl:pt-20 relative text-center md:text-left"
              >
                <p
                  class="text-[#73849B] text-sm sm:text-base lg:text-lg xl:P3 pb-4 sm:pb-5 md:pb-6"
                >
                  {{ post.description }}
                </p>
                <img :src="post.logo" alt="logo" class="mx-auto md:mx-0" />
                <!-- class="w-16 sm:w-20 md:w-24 lg:w-[90px] mx-auto md:mx-0" -->

                <div
                  class="flex flex-col sm:flex-row justify-center md:justify-start pt-2 gap-1 sm:gap-0"
                >
                  <div class="text-[#E77619] text-sm sm:text-base lg:P5">
                    {{ post.title }}
                  </div>
                  <div class="text-[#5C6A7C] text-xs sm:text-sm lg:P4 sm:pt-1">
                    {{ post.titleSuffix }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Next Button (outside right) -->
        <button
          class="hidden sm:flex absolute -right-24 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 cursor-pointer rounded-full"
          @click="nextSlide"
        >
          <img :src="arrowRight" alt="Next" class="w-10 h-10 sm:w-12 sm:h-12" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

import kabitanepali from "/assets/img/sociairPeople/kabitanepali.svg";
import esewaceo from "/assets/img/sociairPeople/ceo-esewa.svg";
import kabitanepali2 from "/assets/img/sociairPeople/kabitanepali2.svg";

import esewa from "/assets/svgs/clients/SociairPeople/esewa.svg";
import yajtech from "/assets/svgs/clients/SociairPeople/yaj.svg";
import news from "/assets/svgs/clients/SociairPeople/newskarkhana.svg";
import arrowLeft from "/assets/svgs/arrowLeft.svg";
import arrowRight from "/assets/svgs/arrowRight.svg";

const posts = [
  {
    imageSrc: esewaceo,
    description:
      "Sociair has been a great support, especially to sensitive sector such as Health Service Provider like us. We deliver our services online. Success of our company is greatly dependent on how we manage our leads and how we deal with our clients. This is simplified by Sociair Platform.",
    title: "Niraj Baidhya",
    titleSuffix: " , CTO - Ambition Guru",
    logo: esewa,
  },
  {
    imageSrc: kabitanepali,
    description:
      "Sociair has become the backbone of our entire business process. What used to take hours across different tools now happens seamlessly in one place. From managing customer interactions to handling internal communication, it's all perfectly synced. I genuinely can't imagine our workflow without Sociair anymore.",
    title: "Aqhter Ali",
    titleSuffix: " , CTO - Yaj Tech",
    logo: yajtech,
  },

  {
    imageSrc: kabitanepali2,
    description:
      "Sociair has become the backbone of our entire business process. What used to take hours across different tools now happens seamlessly in one place. From managing customer interactions to handling internal communication, it's all perfectly synced. I genuinely can't imagine our workflow without Sociair anymore.",
    title: "Mausam Neupane",
    titleSuffix: " , Team Lead - News Karkhana",
    logo: news,
  },
];

const currentIndex = ref(0);

function nextSlide() {
  currentIndex.value = (currentIndex.value + 1) % posts.length;
}

function prevSlide() {
  currentIndex.value =
    currentIndex.value === 0 ? posts.length - 1 : currentIndex.value - 1;
}

// Auto-play functionality
let autoPlayInterval = null;

function startAutoPlay() {
  if (autoPlayInterval) clearInterval(autoPlayInterval);
  autoPlayInterval = setInterval(() => {
    nextSlide();
  }, 5000);
}

function stopAutoPlay() {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
  }
}

onMounted(() => {
  startAutoPlay();
});

onUnmounted(() => {
  stopAutoPlay();
});
</script>
