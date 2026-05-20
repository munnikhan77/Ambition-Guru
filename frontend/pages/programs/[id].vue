<template>
  <div class="bg-white min-h-screen overflow-hidden">
    <!-- Reuses the clean components dynamically -->
    <CourseHero 
      :title="courseTitle" 
      subtitle="Bachelors | 4 years" 
    />

    <CourseWhySectionLeft 
      :title="`Why ${courseTitle} Course in Nepal?`"
      description="This comprehensive four-year program covers key areas such as Software Engineering, Systems Design, Artificial Intelligence, Database Management, and Networking. It provides a strategic balance of strong theoretical engineering fundamentals combined with rigorous practical hands-on experience, ensuring students emerge fully prepared for the rapidly evolving modern tech ecosystem."
    />

    <CourseWhySectionRight 
      :title="`Why ${courseTitle} Course in Nepal?`"
      description="The curriculum is specifically crafted to match global engineering standards while staying highly aligned with the local industry demands. Through workshops, internships, and research opportunities, graduates build high-value leadership profiles that are in demand by elite tech companies worldwide."
    />

    <!-- Dynamic Reusable Dashboard Specifications Section -->
    <CourseSpecsSection :program-slug="slug" />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "#imports";
import CourseHero from "~/components/programs/CourseHero.vue";
import CourseWhySectionLeft from "~/components/programs/CourseWhySectionLeft.vue";
import CourseWhySectionRight from "~/components/programs/CourseWhySectionRight.vue";
import CourseSpecsSection from "~/components/programs/CourseSpecsSection.vue";

const route = useRoute();
const slug = computed(() => route.params.id as string || "bsc-csit");

// Convert route id slug to friendly title
const courseTitle = computed(() => {
  const rawId = slug.value;
  if (rawId.toLowerCase().includes("csit")) return "BSc Computer Science & Information Technology";
  if (rawId.toLowerCase().includes("bca")) return "Bachelor of Computer Application (BCA)";
  if (rawId.toLowerCase().includes("bba")) return "Bachelor of Business Administration (BBA)";
  if (rawId.toLowerCase().includes("mba")) return "Master of Business Administration (MBA)";
  
  // Format slug word-by-word
  return rawId.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
});

useHead({
  title: computed(() => `${courseTitle.value} | Ambition Guru College`),
  meta: [
    {
      name: "description",
      content: "Explore premium higher-education course details, career opportunities, and curriculum syllabi at Ambition Guru College."
    }
  ]
});
</script>
