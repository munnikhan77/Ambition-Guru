<template>
  <div class="bg-[#FBFCFE] overflow-hidden">
    
    <!-- Unified Reusable Common Hero Section -->
    <CommonHero 
      titlePrefix="Our" 
      titleHighlight="Blogs" 
      description="AG College fosters innovation, collaboration, and growth students with knowledge and opportunities."
      imageSrc="/Our Blogs - Girl Image.png"
      imageAlt="Student reading a book"
    />

    <!-- Blogs List Section (Parent Wrapper Component) -->
    <LatestBlogsSection id="featured-posts" />

  </div>
</template>

<script setup lang="ts">
import CommonHero from "~/components/common/CommonHero.vue";
import LatestBlogsSection from "~/components/blogs/LatestBlogsSection.vue";

useHead({
  title: "Our Blogs | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: "Discover expert tips, news updates, product reviews, and student success stories at Ambition Guru College."
    }
  ]
});
</script>
