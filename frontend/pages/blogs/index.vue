<template>
  <div class="bg-[#FBFCFE]">
    <!-- Hero Section -->
    <ImageWithContent
      title="Insights That"
      highlight="Drive"
      titleSuffix="Business "
      highlightSuffix="Clarity"
      description="Sociair Discover expert tips, success stories, product updates, and real-world strategies — all designed to help you streamline business and scale smarter."
      size="lg"
      type="image"
      Class="flex items-center py-10 bg-[#FBFCFE]"
      titleClass="leading-[1.3] !font-bold"
      textWrapperClass="!w-[200px]"
      :imageSrc="SociairIllustration"
      imageAlt="Sociair Illustration"
      imageClass="-mr-20 lg:-mr-40 xl:-mr-60 h-[587px] w-[792px] object-cover"
      buttonLabel="Explore Featured Posts"
      buttonTo="/"
    />

    <!-- Blog Grid -->
    <div
      class="web-container"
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

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center py-10 gap-8">
        <NuxtLink
          v-for="post in posts"
          :key="post.id"
          :to="`/blogs/${post.id}`"
        >
          <Grid
            :imageSrc="post.imageSrc"
            :title="post.title"
            :description="post.shortDescription"
            shadow="yes"
            class="w-[384px] h-[406px] gap-4 hover:bg-[#F0F8FE]"
            type="image"
            button="yes"
            buttonLabel="Read More"
            :buttonTo="`/blogs/${post.id}`"
          />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBlogsStore } from "@/stores/blogs"
import Grid from "~/components/Grid.vue"
import ImageWithContent from "~/components/ImageWithContent.vue"
import CallToActionText from "~/components/CallToActionText.vue"

import SociairIllustration from "/assets/img/Sociair-blog.png"

const store = useBlogsStore()
const posts = store.blogs
</script>
