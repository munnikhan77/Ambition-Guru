<template>
  <div class="grid grid-cols-[40%_60%] lg:grid-cols-2 items-center gap-20">
    <!-- <Grid
            v-for="(post, i) in posts"
            :key="i"
            :imageSrc="post.imageSrc"
            :title="post.title"
            :description="post.description"
            :borderColor="post.borderColor"
            :iconshadowClass="post.iconshadowClass"
            :iconClass="post.iconClass"
            type="icon"
          /> -->

    <div class="w-[544px] h-[360px] flex flex-col gap-4">
      <div class="flex gap-4">
        <div v-for="(post, i) in posts" :key="i" :class="post.Class">
          <div class="flex gap-2 pb-4">
            <img
              :src="post.imageSrc"
              alt="blocked image"
              class="w-[32px] h-[32px] object-cover"
            />
            <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">
              {{ post.title }}
            </h3>
          </div>
          <div class="text-[#73849B] flex-grow text-[16px]">
            {{ post.description }}
          </div>
        </div>
      </div>
      <div
        class="w-full h-[192px] rounded-[32px] P3 text-[#73849B] flex flex-col py-6 px-8 border border-[#FBEADD] shadow-[2px_2px_10px_0px_#F9CBA81A]"
      >
        <div class="flex gap-2 mb-4">
          <img
            src="/assets/svgs/customer-support-stroke-rounded 1.png"
            alt="customer support image"
            class="w-[32px] h-[32px] object-cover"
          />
          <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">Support</h3>
        </div>
        <div class="text-[#73849B] flex-grow text-[16px]">
          Support at Sociair goes beyond ticket resolution — it’s about
          listening actively, responding with empathy.
        </div>
      </div>
    </div>
    <img
      src="/assets/img/OurValues.png"
      alt="our values image"
      class="w-full h-[348px]"
    />
  </div>
</template>

<script setup lang="ts">
import lock from "/assets/svgs/blocked-stroke-rounded 1.svg";
import star from "/assets/svgs/sparkles-stroke-rounded 1.png";
import headPhones from "/assets/svgs/customer-support-stroke-rounded 1.png";
import Grid from "~/components/home/Grid.vue";

const posts = [
  {
    imageSrc: lock,
    title: "Trust",
    description:
      "At Sociair, we treat customer data with care, ensure transparency in every touchpoint.",
    Class:
      "w-[260px] h-[192px] rounded-[32px] P3 text-[#73849B] flex flex-col py-6 px-8 border border-[#DEEAFB] shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: star,
    title: "Value",
    description:
      "We design products that solve real problems, save time, and create measurable impact.",
    Class:
      "w-[260px] h-[192px] rounded-[32px] P3 text-[#73849B] flex flex-col py-6 px-8 border border-[#FDE6F9] shadow-[2px_2px_10px_0px_#FBA6EB14]",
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
</script>
