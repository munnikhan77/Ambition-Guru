<template>
  <section class="py-20 bg-white overflow-x-hidden">
    <CallToActionText
      title="We Have Stories To"
      highlight="Inspire"
      titleSuffix="You"
      layout="center"
    />

    <div class="relative w-full max-w-[1440px] mx-auto mt-10 overflow-visible">
      <button
        @click="prevSlide"
        class="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center hover:opacity-75 transition-opacity"
      >
        <img :src="arrowLeft" alt="Previous" class="w-8 h-8" />
      </button>

      <button
        @click="nextSlide"
        class="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center hover:opacity-75 transition-opacity"
      >
        <img :src="arrowRight" alt="Next" class="w-8 h-8" />
      </button>

      <!-- Carousel Container -->
      <div class="relative w-full mx-auto">
        <div class="flex items-center justify-center relative w-full h-full">
          <!-- Previous Card (Left) - Half outside screen -->
          <div
            class="absolute top-1/2 transform -translate-y-1/2 opacity-50 scale-100 transition-all duration-300 z-10"
            style="
              width: 394px;
              height: auto;
              left: -32px;
              box-shadow: 2px 2px 10px 0px #2374e114;
            "
          >
            <div class="bg-white rounded-[16px] overflow-hidden">
              <div class="grid grid-cols-[40%_60%] w-[627px] mx-auto">
                <div class="relative">
                  <img
                    :src="posts[prevIndex].imageSrc"
                    alt="Previous post"
                    class="w-full h-full object-cover rounded-l-[16px]"
                  />
                </div>
                <div class="py-6 px-10 flex flex-col bg-[#FFFFFF] gap-[67px]">
                  <p class="text-[#5C6A7C] P3">
                    {{ posts[prevIndex].description }}
                  </p>
                  <div class="space-y-1">
                    <div class="text-[#E77619] P3-M divide-x divide-[#DEEAFB]">
                      {{ posts[prevIndex].name }}
                    </div>
                    <div class="text-[#2E353E] P3">
                      {{ posts[prevIndex].company }}
                    </div>
                    <div class="text-[#73849B] P2">
                      {{ posts[prevIndex].location }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Main Card (Center) -->
          <div class="relative z-20">
            <div
              class="bg-white rounded-[16px] overflow-hidden"
              style="box-shadow: 2px 2px 10px 0px #2374e114; height: auto"
            >
              <div class="grid grid-cols-[40%_60%] max-w-[662px] w-full mx-auto">
                <div class="relative">
                  <img
                    :src="posts[currentIndex].imageSrc"
                    alt="current post"
                    class="w-full h-full object-cover rounded-l-[16px]"
                  />
                </div>
                <div class="py-6 px-10 flex flex-col bg-[#FFFFFF] gap-[140px]">
                  <p class="text-[#5C6A7C] P3">
                    {{ posts[currentIndex].description }}
                  </p>
                  <div class="space-y-1">
                    <div class="text-[#E77619] P3-M divide-x divide-[#DEEAFB]">
                      {{ posts[currentIndex].name }}
                    </div>
                    <div class="text-[#2E353E] P3">
                      {{ posts[currentIndex].company }}
                    </div>
                    <div class="text-[#73849B] P2">
                      {{ posts[currentIndex].location }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Next Card (Right) - Half outside screen -->
          <div
            class="absolute top-1/2 transform -translate-y-1/2 opacity-50 scale-100 transition-all duration-2 z-10"
            style="
              width: 394px;
              right: -32px;
              height: auto;
              box-shadow: 2px 2px 10px 0px #2374e114;
            "
          >
            <div class="bg-white rounded-[16px] overflow-hidden">
              <div class="grid grid-cols-[40%_60%] w-[627px] mx-auto">
                <div class="relative">
                  <img
                    :src="posts[nextIndex].imageSrc"
                    alt="next post"
                    class="w-full h-full object-cover rounded-l-[16px]"
                  />
                </div>
                <div class="py-6 px-10 flex flex-col bg-[#FFFFFF] gap-[67px]">
                  <p class="text-[#5C6A7C] P3">
                    {{ posts[nextIndex].description }}
                  </p>
                  <div class="space-y-1">
                    <div class="text-[#E77619] P3-M divide-x divide-[#DEEAFB]">
                      {{ posts[nextIndex].name }}
                    </div>
                    <div class="text-[#2E353E] P3">
                      {{ posts[nextIndex].company }}
                    </div>
                    <div class="text-[#73849B] P2">
                      {{ posts[nextIndex].location }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

import Sabin from "/assets/svgs/clients/SociairPeople/Sabin.svg";
import Sabin1 from "/assets/svgs/clients/SociairPeople/Sabin1.svg";
import Sabin2 from "/assets/svgs/clients/SociairPeople/Sabin2.svg";

import arrowLeft from "/assets/svgs/arrowLeft.svg";
import arrowRight from "/assets/svgs/arrowRight.svg";

const posts = [
  {
    imageSrc: Sabin,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Sabin Neupane",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin1,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Elina Ray",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin2,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Kabita Nepali",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
];

const currentIndex = ref(0);

const prevIndex = computed(() => {
  return currentIndex.value === 0 ? posts.length - 1 : currentIndex.value - 1;
});

const nextIndex = computed(() => {
  return (currentIndex.value + 1) % posts.length;
});

function nextSlide() {
  currentIndex.value = (currentIndex.value + 1) % posts.length;
}

function prevSlide() {
  currentIndex.value =
    currentIndex.value === 0 ? posts.length - 1 : currentIndex.value - 1;
}
</script>
