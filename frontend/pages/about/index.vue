<template>
  <div class="bg-white min-h-screen">

    <!-- Hero: matches design — "Our College" + student in Ambition Guru tee -->
    <CommonHero
      titlePrefix="Our"
      titleHighlight="College"
      description="AG College fosters innovation, collaboration, and growth students with knowledge and opportunities."
      imageSrc="https://images.unsplash.com/photo-1544717302-de2938b70022?auto=format&fit=crop&w=600&q=80"
      imageAlt="Ambition Guru College student"
    />

    <!-- Mission & Vision Section -->
    <MissionVisionSection
      title="Visionary Goals,"
      highlight="Impactful Mission"
      :items="missionVisionItems"
    />

    <!-- Board Directors Carousel -->
    <BoardDirectors />

  </div>
</template>

<script setup lang="ts">
import CommonHero from "~/components/common/CommonHero.vue";
import MissionVisionSection from "~/components/about/MissionVisionSection.vue";
import BoardDirectors from "~/components/about/BoardDirectors.vue";

useHead({
  title: "Our College | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: "AG College fosters innovation, collaboration, and growth — empowering students with knowledge and opportunities in tech, management, and leadership."
    }
  ]
});

const missionVisionItems = [
  {
    icon: "mission" as const,
    title: "Our Mission",
    quote: '"Affordability & Accessibility"',
    description: "Opening the doors to learning, where every skill can be learned and every learner can grow. Our goal is to empower individuals worldwide to tackle significant challenges."
  },
  {
    icon: "vision" as const,
    title: "Our Vision",
    quote: '"पढ़न र सिक्न" - To learn and grow',
    description: "Breaking barriers with learning that is accessible and affordable, ensuring every ambition becomes achievable."
  }
];
</script>
