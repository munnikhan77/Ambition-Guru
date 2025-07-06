<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 items-center py-20">
    <!-- LEFT CONTENT -->
    <div class="max-w-[518px] text-center lg:text-left flex flex-col gap-6">
      <h1
        class="font-semibold text-[48px] sm:text-[40px] lg:text-[48px] leading-[130%] font-sans"
      >
        Insights That <span class="text-[#E77619]">Drive</span><br />
        Business <span class="text-[#E77619]">Clarity</span>
      </h1>
      <p class="text-[#73849B] text-base leading-relaxed">
        Sociair Discover expert tips, success stories, product updates, and
        real-world strategies — all designed to help you streamline business and
        scale smarter.
      </p>

      <div class="flex justify-center lg:justify-start">
        <UButton
          label="Explore Featured Posts"
          class="bg-[#2374E1] px-[32px] py-[12px] text-white rounded-full w-fit"
        />
      </div>
    </div>

    <!-- RIGHT IMAGE -->
    <img
      src="/assets/svgs/Sociair-blog.svg"
      alt="Sociair Illustration"
      class="w-[756px] h-[576px] object-cover"
    />
  </div>

  <div class="max-w-[1200px] mx-auto px-4 py-12">
    <h2 class="text-center text-2xl md:text-3xl font-semibold font-ibm mb-10">
      Sociair <span class="text-[#E77619]">Says</span>
    </h2>

    <!-- Responsive Grid of Blogs -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <UBlogPost
        v-for="(post, i) in posts"
        :key="i"
        class="w-full max-w-full h-[406px] rounded-[32px] border border-[#DEEAFB] shadow-[2px_2px_8px_0px_#00000014] flex flex-col"
      >
        <img
          :src="post.image"
          alt="Post Image"
          class="w-full h-48 object-cover rounded-t-[32px]"
        />
        <div class="p-4 flex flex-col flex-grow">
          <h3 class="text-gray-900 font-semibold mb-2 text-lg">
            {{ post.title }}
          </h3>
          <p class="text-gray-600 flex-grow text-sm">
            {{ post.description }}
          </p>
        </div>
        <div class="flex justify-end p-4">
          <UButton
            to="blogs/detail"
            label="Read More  >"
            class="text-[#2374E1] text-[16px]"
          />
        </div>
      </UBlogPost>
    </div>
  </div>
  <div class="max-w-[1200px] mx-auto px-4 py-12">
    <img
      src="/assets/img/blogReady.png"
      alt="Sociair Illustration"
      class="w-[1200px] h-[203px] object-cover"
    />
  </div>
</template>
<script setup lang="ts">
import { UButton } from "#components";

import blog1 from "@/assets/img/blog1.png";
import blog2 from "@/assets/img/blog2.png";
import blog3 from "@/assets/img/blog3.png";

const posts = [
  {
    image: blog1,
    title: "How Sociair Handles Social Media So You Don't Have To",
    description:
      "Struggling to manage Instagram, Facebook, and LinkedIn separately? Sociair lets you plan...",
  },
  {
    image: blog2,
    title: "How Sociair Makes Customer Support Delightfully Easy",
    description:
      "Answer tickets, chats, and emails from one unified inbox. Discover how your support ...",
  },
  {
    image: blog3,
    title: "Say Goodbye to Multiple Tools — Sociair Brings It All Together",
    description:
      "Switching between CRMs, marketing tools, and helpdesks? See how Sociair replaces them all ...",
  },
];
</script>
