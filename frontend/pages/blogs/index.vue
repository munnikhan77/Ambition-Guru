<template>
  <div class="bg-[#FBFCFE]">
    <ImageWithContent
      title="Insights That"
      highlight="Drive"
      titleSuffix="Business "
      highlightSuffix="Clarity"
      description="Sociair Discover expert tips, success stories, product updates, and real-world strategies — all designed to help you streamline business and scale smarter."
      size="lg"
      type="image"
      Class="flex items-center py-57 bg-[#FBFCFE]"
      titleClass="leading-[1.3] !font-bold"
      textWrapperClass="!w-[200px]"
      :imageSrc="SociairIllustration"
      imageAlt="Sociair Illustration"
      imageClass="w-[756px] mx-auto object-cover absolute top-30 right-0"
      buttonLabel="Explore Featured Posts"
      buttonTo="/"
    />

    <div
      class="py-20"
      style="
        background: linear-gradient(
          110.87deg,
          rgba(240, 248, 254, 0.02) 23.78%,
          rgba(240, 248, 254, 0.2) 29.51%,
          rgba(240, 248, 254, 0.3) 33.56%
        );
      "
    >
      <CallToActionText title="Sociair" highlight="Says" layout="center" />
      <NuxtLink
        to="blogs/detail"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center py-10 px-30 gap-8"
      >
        <Grid
          v-for="(post, i) in posts"
          :key="i"
          :imageSrc="post.imageSrc"
          :title="post.title"
          :description="post.description"
          shadow="yes"
          class="w-[384px] h-[406px] gap-4 hover:bg-[#F0F8FE]"
          type="image"
          button="yes"
          buttonLabel="Read More"
          buttonTo="blogs/detail"
        />
      </NuxtLink>
    </div>
  </div>
</template>
<script setup lang="ts">
import Grid from "~/components/Grid.vue";
import ImageWithContent from "~/components/ImageWithContent.vue";
import CallToActionText from "~/components/CallToActionText.vue";

import blog1 from "@/assets/img/blog1.png";
import blog2 from "@/assets/img/blog2.png";
import blog3 from "@/assets/img/blog3.png";

import SociairIllustration from "/assets/img/Sociair-blog.png";

const posts = [
  {
    imageSrc: blog1,
    title: "How Sociair Handles Social Media So You Don't Have To",
    description:
      "Struggling to manage Instagram, Facebook, and LinkedIn separately? Sociair lets you plan...",
  },
  {
    imageSrc: blog2,
    title: "How Sociair Makes Customer Support Delightfully Easy",
    description:
      "Answer tickets, chats, and emails from one unified inbox. Discover how your support ...",
  },
  {
    imageSrc: blog3,
    title: "Say Goodbye to Multiple Tools — Sociair Brings It All Together",
    description:
      "Switching between CRMs, marketing tools, and helpdesks? See how Sociair replaces them all ...",
  },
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
