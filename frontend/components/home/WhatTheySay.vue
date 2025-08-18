<template>
  <div class="px-30 py-20">
    <CallToActionText
      title="What They Say, Says"
      highlight="Everything"
      layout="center"
    />
    <div class="overflow-hidden relative">
      <div
        class="flex transition-transform duration-700 ease-in-out"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
      >
        <div
          v-for="(post, i) in posts"
          :key="i"
          class="flex-shrink-0 w-full flex gap-[56px] pt-10"
        >
          <img
            :src="post.imageSrc"
            alt="post image"
            class="w-[350px] h-[350px]"
          />
          <div class="pt-20 relative">
            <p class="text-[#73849B] P3 pb-6">
              {{ post.description }}
            </p>
            <img :src="post.logo" alt="logo" class="w-[90px]" />
            <div class="flex pt-2">
              <div class="text-[#E77619] P5">{{ post.title }}</div>
              <div class="text-[#5C6A7C] P4 pt-1">
                {{ post.titleSuffix }}
              </div>
            </div>
            <div class="flex gap-12 pt-6 items-center">
              <img
                :src="arrowLeft"
                alt="Previous"
                class="w-12 h-12 cursor-pointer hover:opacity-75"
                @click="prevSlide"
              />
              <img
                :src="arrowRight"
                alt="Next"
                class="w-12 h-12 cursor-pointer hover:opacity-75"
                @click="nextSlide"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import kabitanepali from "/assets/img/sociairPeople/kabitanepali.svg";
import esewaceo from "/assets/img/sociairPeople/ceo-esewa.svg";
import kabitanepali2 from "/assets/img/sociairPeople/kabitanepali2.svg";

import esewa from "/assets/svgs/clients/SociairPeople/esewa.svg";
import arrowLeft from "/assets/svgs/arrowLeft.svg";
import arrowRight from "/assets/svgs/arrowRight.svg";

const posts = [
  {
    imageSrc: kabitanepali,
    description:
      "Sociair has become the backbone of our entire business process. What used to take hours across different tools now happens seamlessly in one place. From managing customer interactions to handling internal communication, it's all perfectly synced. I genuinely can’t imagine our workflow without Sociair anymore.",
    title: "Kabita Nepali",
    titleSuffix: ", CEO Esewa",
    logo: esewa,
  },
  {
    imageSrc: esewaceo,
    description:
      "Sociair has become the backbone of our entire business process. What used to take hours across different tools now happens seamlessly in one place. From managing customer interactions to handling internal communication, it's all perfectly synced. I genuinely can’t imagine our workflow without Sociair anymore.",
    title: "orange",
    titleSuffix: ", CEO Esewa",
    logo: esewa,
  },
  {
    imageSrc: kabitanepali2,
    description:
      "Sociair has become the backbone of our entire business process. What used to take hours across different tools now happens seamlessly in one place. From managing customer interactions to handling internal communication, it's all perfectly synced. I genuinely can’t imagine our workflow without Sociair anymore.",
    title: "pink",
    titleSuffix: ", CEO Esewa",
    logo: esewa,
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
</script>
