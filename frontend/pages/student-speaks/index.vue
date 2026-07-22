<template>
  <div class="bg-white min-h-screen">
    <CommonHero
      titlePrefix="Student"
      titleHighlight="Speaks"
      description="Our program guides students from enrollment through hands-on learning to successful employment opportunities."
      imageSrc="/Our College - Girl Image_1.png"
      imageAlt="Ambition Guru College student holding books"
    />

    <CommonEnrollmentStoriesGrid />

    <CommonTestimonialsGrid />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Student Speaks | Ambition Guru College",
  meta: [
    {
      name: "description",
      content:
        "Hear from Ambition Guru College students about their journey from enrollment to employment.",
    },
  ],
});
</script>
