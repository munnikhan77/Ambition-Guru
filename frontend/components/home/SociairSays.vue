<template>
  <div class="py-12 sm:py-16 lg:py-20 px-4 web-container">
    <!-- Call To Action -->
    <CallToActionText title="Sociair" highlight="Says" layout="center" />

    <!-- Responsive Grid -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-10"
    >
      <NuxtLink v-for="post in posts" :key="post.id" :to="`/blogs/${post.id}`">
        <Grid
          titleClass="line-clamp-2 !font-semibold"
          :imageSrc="post.imageSrc"
          :title="post.heading"
          :description="post.shortDescription"
          shadow="yes"
          class="w-[384px] h-[406px] gap-4 hover:bg-[#F0F8FE]"
          type="image"
          button="yes"
          buttonLabel="Read More"
          :buttonTo="`/blogs/${post.id}`"
        />
      </NuxtLink>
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
import { useBlogsStore } from "@/stores/blogs";

const store = useBlogsStore();
const posts = store.blogs.slice(0, 3);
</script>
