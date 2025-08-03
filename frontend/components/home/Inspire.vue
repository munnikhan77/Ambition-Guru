<template>
  <section class="py-20 bg-white">
    <CallToActionText
      title="We Have Stories To"
      highlight="Inspire"
      titleSuffix="You"
      layout="center"
    />

    <div class="relative w-full max-w-[1440px] mx-auto mt-10">
      <button
        @click="prevSlide"
        class="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center hover:opacity-75 transition-opacity"
      >
        <img :src="arrowLeft" alt="Previous" class="w-8 h-8" />
      </button>

      <button
        @click="nextSlide"
        class="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center hover:opacity-75 transition-opacity"
      >
        <img :src="arrowRight" alt="Next" class="w-8 h-8" />
      </button>

      <!-- Carousel Container -->
      <div class="relative w-full h-[390px]">
        <div class="flex items-center justify-center relative w-full h-full">
          <!-- Previous Card (Left) -->
          <div
            class="absolute justify-center opacity-50 scale-90 transition-all duration-300 z-10"
            style="width: 331px; left: -165px"
          >
            <div
              class="bg-white rounded-[20px] border border-gray-200 shadow-sm overflow-hidden"
            >
              <div class="grid grid-cols-2 h-[250px]">
                <div class="relative">
                  <img
                    :src="posts[prevIndex].imageSrc"
                    alt="previous post"
                    class="w-full h-full object-cover rounded-l-[20px]"
                  />
                </div>
                <div class="p-4 flex flex-col justify-center bg-gray-50">
                  <p
                    class="text-[#73849B] text-xs leading-relaxed mb-3 line-clamp-3"
                  >
                    {{ posts[prevIndex].description }}
                  </p>
                  <div class="space-y-1">
                    <div class="text-[#E77619] font-semibold text-sm">
                      {{ posts[prevIndex].name }}
                    </div>
                    <div class="text-[#5C6A7C] text-xs font-medium">
                      {{ posts[prevIndex].company }}
                    </div>
                    <div class="text-[#5C6A7C] text-xs">
                      {{ posts[prevIndex].location }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Main Card (Center) -->
          <div class="relative z-20 mx-auto">
            <div
              class="bg-white rounded-[24px] border border-gray-200 shadow-lg overflow-hidden"
            >
              <div class="grid grid-cols-[40%_60%] w-[662px] h-[390px]">
                <div class="relative">
                  <img
                    :src="posts[currentIndex].imageSrc"
                    alt="current post"
                    class="w-full h-full object-cover rounded-l-[24px]"
                  />
                </div>
                <div class="pt-6 px-10 flex flex-col justify-center bg-gray-50">
                  <p class="text-[#73849B] text-sm leading-relaxed mb-6">
                    {{ posts[currentIndex].description }}
                  </p>
                  <div class="space-y-1">
                    <div class="text-[#E77619] font-semibold text-base">
                      {{ posts[currentIndex].name }}
                    </div>
                    <div class="text-[#5C6A7C] text-sm font-medium">
                      {{ posts[currentIndex].company }}
                    </div>
                    <div class="text-[#5C6A7C] text-xs">
                      {{ posts[currentIndex].location }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Next Card (Right) -->
          <div
            class="absolute justify-center opacity-50 scale-90 transition-all duration-300 z-10"
            style="width: 331px; right: -165px"
          >
            <div
              class="bg-white rounded-[20px] border border-gray-200 shadow-sm overflow-hidden"
            >
              <div class="grid grid-cols-2 h-[250px]">
                <div class="relative">
                  <img
                    :src="posts[nextIndex].imageSrc"
                    alt="next post"
                    class="w-full h-full object-cover rounded-l-[20px]"
                  />
                </div>
                <div class="p-4 flex flex-col justify-center bg-gray-50">
                  <p
                    class="text-[#73849B] text-xs leading-relaxed mb-3 line-clamp-3"
                  >
                    {{ posts[nextIndex].description }}
                  </p>
                  <div class="space-y-1">
                    <div class="text-[#E77619] font-semibold text-sm">
                      {{ posts[nextIndex].name }}
                    </div>
                    <div class="text-[#5C6A7C] text-xs font-medium">
                      {{ posts[nextIndex].company }}
                    </div>
                    <div class="text-[#5C6A7C] text-xs">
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
    name: "Sabin Neupane",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin2,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Sabin Neupane",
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
