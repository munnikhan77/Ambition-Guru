<template>
  <div class="py-20">
    <CallToActionText title="Sociair" highlight="Says" layout="center" />
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-30 py-10 justify-items-center"
    >
      <Grid
        v-for="(post, i) in posts"
        :key="i"
        :imageSrc="post.imageSrc"
        :title="post.title"
        :description="post.description"
        shadow="yes"
        class="w-[384px] h-[406px] gap-4"
        type="image"
        button="yes"
        buttonLabel="Read More"
        buttonTo="blogs/detail"
      />
      <!-- :buttonTo="`/blogs/detail/${post.id}`" -->
    </div>

    <div class="w-full flex justify-center">
      <UButton
        to="/blogs"
        label="See All"
        class="px-6 py-3 text-[#F0F8FE] bg-[#2374E1] hover:bg-[#1E63C7] rounded-full"
      />
    </div>
  </div>
</template>

<script setup>
import { UButton } from "#components";
import Grid from "~/components/Grid.vue";
import blog1 from "@/assets/img/blog1.png";
import blog2 from "@/assets/img/blog2.png";
import blog3 from "@/assets/img/blog3.png";
const posts = [
  {
    imageSrc: blog1,
    title: "How Sociair Handles Social Media So You Don't Have To",
    description:
      "Struggling to manage Instagram, Facebook, and LinkedIn separately? Sociair lets you plan",
  },
  {
    imageSrc: blog2,
    title: "How Sociair Makes Customer Support Delightfully Easy",
    description:
      "Answer tickets, chats, and emails from one unified inbox. Discover how your support",
  },
  {
    imageSrc: blog3,
    title: "Say Goodbye to Multiple Tools — Sociair Brings It All Together",
    description:
      "Switching between CRMs, marketing tools, and helpdesks? See how Sociair replaces them all",
  },
  
];
</script>
