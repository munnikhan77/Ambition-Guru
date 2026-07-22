<template>
  <div class="bg-white min-h-screen">
    <CommonHero
      titlePrefix="Our"
      titleHighlight="Gallery"
      description="AG College hosts events, labs, classrooms, and a student gallery showcasing creative and academic work."
      imageSrc="/Our College - Girl Image_1.png"
      imageAlt="Ambition Guru College student holding books"
    />

    <CommonGalleryGrid />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Gallery | Ambition Guru College",
  meta: [
    {
      name: "description",
      content:
        "Browse photos from Ambition Guru College events, labs, classrooms, and student life.",
    },
  ],
});
</script>
