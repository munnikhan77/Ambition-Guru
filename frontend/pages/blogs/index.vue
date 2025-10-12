<template>
  <div class="bg-[#FBFCFE] overflow-hidden">
    <!-- Hero Section -->
    <div>
      <!-- <ImageWithContent
        title="Insights That"
        highlight="Drive"
        titleSuffix="Business "
        highlightSuffix="Clarity"
        description="Sociair Discover expert tips, success stories, product updates, and real-world strategies — all designed to help you streamline business and scale smarter."
        size="lg"
        type="image"
        Class="grid grid-cols-1 lg:grid-cols-2 items-center justify-center xl:h-[60vh] gap-10 lg:gap-14 px-4 lg:px-8"
        titleClass="leading-[1.3] lg-w-130 !font-bold"
        textWrapperClass="!w-full max-w-lg"
        :imageSrc="SociairIllustration"
        imageAlt="Sociair Illustration"
        imageClass="w-full max-w-md lg:max-w-lg xl:max-w-xl -mr-12 lg:-mr-24 xl:-mr-30 h-auto object-cover mx-auto"
        buttonLabel="Explore Featured Posts"
        buttonTo="/"
      /> -->
      <ImageWithContent
        title="Insights That"
        highlight="Drive"
        titleSuffix="Business "
        highlightSuffix="Clarity"
        description="Sociair Discover expert tips, success stories, product updates, and real-world strategies — all designed to help you streamline business and scale smarter."
        size="lg"
        type="image"
        :imageSrc="SociairIllustration"
        imageAlt="Sociair Illustration"
        imageClass="w-full max-w-md lg:max-w-lg xl:max-w-xl -mr-4 lg:-mr-24 xl:-mr-30 h-auto mb-0 object-cover mx-auto scale-140 sm:pt-18 pt-10 pb-10 sm:pb-0"
        buttonLabel="Explore Featured Posts"
        buttonTo="#featured-posts"
      />
    </div>
    <!-- Blog Grid -->
    <div
      id="featured-posts"
      class="web-container px-4 md:px-8 lg:px-30 pb-20"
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

      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center py-10 gap-6 lg:gap-8"
      >
        <NuxtLink
          v-for="post in posts"
          :key="post.id"
          :to="`/blogs/${post.id}`"
          class="w-full"
        >
          <Grid
            titleClass="line-clamp-2 !font-semibold"
            :imageSrc="post.imageSrc"
            :title="post.heading"
            :description="post.shortDescription"
            shadow="yes"
            class="w-full max-w-sm mx-auto h-auto min-h-[400px] gap-4 hover:bg-[#F0F8FE] transition-colors duration-200"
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
import { ref, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useBlogsStore } from "@/stores/blogs";

import Grid from "~/components/Grid.vue";
import ImageWithContent from "~/components/ImageWithContent.vue";
import CallToActionText from "~/components/CallToActionText.vue";

import SociairIllustration from "/assets/img/Sociair-blog.png";

const store = useBlogsStore();
const posts = ref<any[]>([]);

async function loadBlogs() {
  try {
    const data = await store.getBlogs();
    posts.value = data.map((item: any) => ({
      id: item.id,
      imageSrc: item.image || "/assets/img/default-blog.png",
      heading: item.title || "",
      shortDescription: item.short_description || "",
      date: item.created_at_parsed || "",
      detail: item.description || "",
      slug: item.slug || "",
      readTime: item.read_time || null,
      tags: item.tags || [],
    }));
  } catch (error) {
    console.error("Failed to load blogs:", error);
  }
}

onMounted(() => {
  loadBlogs();
});
</script>
