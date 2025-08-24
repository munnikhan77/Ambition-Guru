<template>
  <div class="py-12 sm:py-16 lg:py-20 px-4 web-container">
    <!-- Call To Action -->
    <CallToActionText title="Sociair" highlight="Says" layout="center" />

    <!-- Responsive Grid -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-10"
    >
      <Grid
        v-for="(post, i) in posts"
        :key="i"
        :imageSrc="post.imageSrc"
        :title="post.title"
        :description="post.description"
        :descriptionClass="'line-clamp-2 text-[#73849B] P3 mt-4'"
        shadow="yes"
        class="w-full max-w-sm sm:max-w-md lg:max-w-[384px] h-auto gap-4"
        type="image"
        button="yes"
        buttonLabel="Read More"
        buttonTo="blogs/detail"
      />
      <!-- If you need dynamic routes, uncomment below -->
      <!-- :buttonTo="`/blogs/detail/${post.id}`" -->
    </div>

    <!-- See All Button -->
    <div class="w-full flex justify-center mt-10">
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
      "Struggling to manage Instagram, Facebook, and LinkedIn separately? Sociair lets you plan lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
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
