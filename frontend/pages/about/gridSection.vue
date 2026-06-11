<template>
  <div class="grid grid-cols-1 lg:grid-cols-[40%_60%] xl:grid-cols-2 items-center gap-8 md:gap-12 lg:gap-16 xl:gap-20">
    <div class="w-full max-w-[544px] mx-auto lg:mx-0 flex flex-col gap-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div v-for="(post, i) in posts" :key="i" :class="getResponsiveClass(post.Class)">
          <div class="flex gap-2 pb-4">
            <img
              :src="post.imageSrc"
              alt="blocked image"
              class="w-6 h-6 sm:w-8 sm:h-8 object-cover flex-shrink-0"
            />
            <h3 class="text-gray-900 font-semibold mb-2 text-lg sm:text-xl">
              {{ post.title }}
            </h3>
          </div>
          <div class="text-[#73849B] flex-grow text-sm sm:text-base">
            {{ post.description }}
          </div>
        </div>
      </div>
      <div
        class="w-full min-h-[160px] sm:min-h-[180px] lg:min-h-[192px] rounded-2xl sm:rounded-3xl lg:rounded-[32px] text-[#73849B] flex flex-col py-4 px-6 sm:py-6 sm:px-8 border border-[#FBEADD] shadow-[2px_2px_10px_0px_#F9CBA81A]"
      >
        <div class="flex gap-2 mb-4">
<!--          <img-->
<!--            src="/assets/img/customer-support-stroke-rounded.png"-->
<!--            alt="customer support image"-->
<!--            class="w-6 h-6 sm:w-8 sm:h-8 object-cover flex-shrink-0"-->
<!--          />-->
          <h3 class="text-gray-900 font-semibold mb-2 text-lg sm:text-xl">Support</h3>
        </div>
        <div class="text-[#73849B] flex-grow text-sm sm:text-base">
          Support at Sociair goes beyond ticket resolution — it's about
          listening actively, responding with empathy.
        </div>
      </div>
    </div>
    <div class="w-full max-w-md mx-auto lg:max-w-none">
      <img
        src="/assets/img/OurValues.png"
        alt="our values image"
        class="w-full h-auto object-cover rounded-lg scale-110`"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import lock from "/assets/svgs/blocked-stroke-rounded.svg";
import star from "/assets/img/sparkles-stroke-rounded.png";
// import headPhones from "/assets/img/customer-support-stroke-rounded.png";
// import Grid from "~/components/Grid.vue";

const posts = [
  {
    imageSrc: lock,
    title: "Trust",
    description:
      "At Sociair, we treat customer data with care, ensure transparency in every touchpoint.",
    Class:
      "w-full min-h-[160px] sm:min-h-[180px] lg:min-h-[192px] rounded-2xl sm:rounded-3xl lg:rounded-[32px] text-[#73849B] flex flex-col py-4 px-6 sm:py-6 sm:px-8 border border-[#DEEAFB] shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: star,
    title: "Value",
    description:
      "We design products that solve real problems, save time, and create measurable impact.",
    Class:
      "w-full min-h-[160px] sm:min-h-[180px] lg:min-h-[192px] rounded-2xl sm:rounded-3xl lg:rounded-[32px] text-[#73849B] flex flex-col py-4 px-6 sm:py-6 sm:px-8 border border-[#FDE6F9] shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  //   {
  //     imageSrc: headPhones,
  //     title: "Support",
  //     description:
  //       "Support at Sociair goes beyond ticket resolution — it’s about listening actively, responding with empathy.",
  //     borderColor: "#FBEADD",
  //     iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  //     iconClass:
  //       "w-[260px] h-[192px] rounded-[32px] flex px-8 py-6 font-medium gap-4 ",
  //   },
];

function getResponsiveClass(className: string) {
  return className.replace('w-[260px]', 'w-full').replace('h-[192px]', 'min-h-[160px] sm:min-h-[180px] lg:min-h-[192px]');
}
</script>
