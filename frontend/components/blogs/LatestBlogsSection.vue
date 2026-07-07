<template>
  <div class="bg-white">
    <div class="max-w-[1376px] web-container mx-auto">

      <!-- Blog Grid -->
      <BlogGrid
        :blogs="posts"
        :loading="blogsStore.loading"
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
import { computed, onMounted, ref, watch } from "vue";

import BlogGrid from "~/components/blogs/BlogGrid.vue";
import UiPagination from "~/components/common/UiPagination.vue";
import { useBlogsStore } from "~/stores/blogs";

const blogsStore = useBlogsStore();

const currentPage = ref(1);
const itemsPerPage = 6;

const pagination = computed(() => blogsStore.pagination);

/* Map backend Blog shape to the Post shape BlogGrid/BlogCard expect */
const posts = computed(() =>
  blogsStore.blogs.map((blog) => ({
    id: blog.id,
    imageSrc: blog.image || "/assets/img/default-blog.png",
    title: blog.title,
    excerpt: blog.short_description,
    date: blog.created_at_parsed,
    shares: blog.read_time ? `${blog.read_time} min read` : "",
    detail: blog.description,
    slug: blog.slug,
    tags: blog.tags || [],
  }))
);

const fetchPage = (page: number) => {
  blogsStore.getBlogs(page, itemsPerPage);
};

/* Scroll Top on Pagination */
watch(currentPage, (page) => {
  fetchPage(page);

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

onMounted(() => {
  fetchPage(currentPage.value);
});
</script>
