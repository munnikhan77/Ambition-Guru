<template>
  <div class="py-[16px] px-[20px] sm:py-20 sm:px-10">
    <div v-if="blog" class="max-w-[788px] mx-auto">
      <CallToActionText
        :title="blog.title"
        :highlight="blog.highlight"
        :titleSuffix="blog.titleSuffix"
        :highlightSuffix="blog.highlightSuffix"
        :titleSuffix2="blog.titleSuffix2"
        :description="blog.shortDescription"
        layout="center"
      />

      <div class="flex justify-center items-center gap-3 text-sm text-[#5C6A7C]">
        <span>{{ blog.date }}</span>
        <div class="w-2 h-2 rounded-full bg-[#DEEAFB]"></div>
        <span>{{ blog.time }}</span>
      </div>

      <div class="mt-6 mb-10">
        <img
          :src="blog.imageSrc"
          :alt="blog.title"
          class="w-full h-[300px] rounded-[32px] object-cover"
        />
      </div>

      <div
        class="text-[#5C6A7C] leading-7 flex flex-col gap-4 justify-evenly"
        v-html="blog.detail"
      ></div>
    </div>

    <div v-else class="text-center py-20">
      <p class="text-[#5C6A7C]">Blog not found.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { useBlogsStore } from "@/stores/blogs";
import CallToActionText from "~/components/CallToActionText.vue";

const route = useRoute();
const store = useBlogsStore();

const blogId = Number(route.params.id);
const blog = store.getBlogById(blogId);
</script>
