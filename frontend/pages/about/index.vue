<template>
  <div class="bg-white min-h-screen">
    
    <!-- Unified Reusable Common Hero Section -->
    <CommonHero 
      titlePrefix="Our" 
      titleHighlight="College" 
      description="AG College fosters innovation, collaboration, and growth students with knowledge and opportunities."
      imageSrc="assets/img/Image.png"
      imageAlt="Student portrait"
    />

    <!-- Mission & Vision Section placed dynamically -->
    <MissionVisionSection 
      title="Visionary Goals," 
      highlight="Impactful Mission" 
      :items="missionVisionItems" 
    />

  </div>
</template>

<script setup lang="ts">
import CommonHero from "~/components/common/CommonHero.vue";
import MissionVisionSection from "~/components/about/MissionVisionSection.vue";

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
    quote: '"पढ़न र सिक्न" - To learn and grow',
    description: "Breaking barriers with learning that is accessible and affordable, ensuring every ambition becomes achievable."
  }
];
</script>
