<template>
  <LatestNews
    titlePrefix="Latest"
    titleHighlight="News & Events"
    :newsItems="newsData"
    :showbutton="true"
  />
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import LatestNews from "./LatestNews.vue";
import { useBlogsStore } from "~/stores/blogs";

const blogsStore = useBlogsStore();

const newsData = computed(() =>
  blogsStore.blogs.map((blog) => ({
    id: blog.id,
    title: blog.title,
    date: blog.created_at_parsed,
    shares: blog.read_time ? `${blog.read_time} min read` : "",
    excerpt: blog.short_description,
    image: blog.image || "/assets/img/default-blog.png",
  }))
);

onMounted(() => {
  if (!blogsStore.blogs.length) {
    blogsStore.getBlogs(1, 6);
  }
});
</script>
