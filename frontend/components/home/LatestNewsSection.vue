<template>
  <LatestNews 
    titlePrefix="Latest" 
    titleHighlight="News & Events" 
    :newsItems="newsData" 
    :showbutton="true"
  />
</template>

<script setup lang="ts">
import LatestNews from "./LatestNews.vue";
import { staticBlogs } from "~/data/staticBlogs";

const newsData = staticBlogs.map(blog => ({
  id: blog.id,
  title: blog.title,
  date: blog.date,
  shares: blog.shares,
  excerpt: blog.excerpt,
  image: blog.imageSrc
}));
</script>
