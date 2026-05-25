<template>
  <div class="bg-white pb-20">
    <div class="max-w-[1376px] web-container mx-auto">
      
      <!-- Blog Grid -->
      <BlogGrid 
        :blogs="posts" 
        :loading="false"
      />

      <!-- Pagination -->
      <div
        v-if="pagination.total > pagination.per_page"
        class="flex justify-center mt-12"
      >
        <UiPagination
          v-model="currentPage"
          :total-items="pagination.total"
          :items-per-page="pagination.per_page"
        />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";

import BlogGrid from "~/components/blogs/BlogGrid.vue";
import UiPagination from "~/components/common/UiPagination.vue";
import { staticBlogs, type StaticBlogPost } from "~/data/staticBlogs";

const allPosts = ref<StaticBlogPost[]>(staticBlogs);

const currentPage = ref(1);
const itemsPerPage = 3;

/* Pagination Object */
const pagination = computed(() => ({
  current_page: currentPage.value,
  last_page: Math.ceil(allPosts.value.length / itemsPerPage),
  per_page: itemsPerPage,
  total: allPosts.value.length,
}));

/* Paginated Posts */
const posts = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return allPosts.value.slice(startIndex, endIndex);
});

/* Scroll Top on Pagination */
watch(currentPage, () => {
  const element = document.getElementById("featured-posts");

  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  } else {
    window.scrollTo({
      top: 400,
      behavior: "smooth",
    });
  }
});
</script>
