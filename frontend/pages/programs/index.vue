<template>
  <div class="bg-white min-h-screen overflow-hidden">
    <!-- Component 1: Course Hero Section -->
    <CourseHero 
      title="BSc Computer Science & Information Technology" 
      subtitle="Bachelors | 4 years" 
    />

    <!-- Component 2: Why Section (Phone left, Text right) -->
    <CourseWhySectionLeft 
      title="Why B.Sc.CSIT Course in Nepal?"
      :paragraphs="[
        'The B.Sc.CSIT program in Nepal is designed for students who have completed their +2 levels or A-levels who has a strong background in science and mathematics and who want to pursue a career in the IT field. This four-year program covers key areas such as Networking, Artificial Intelligence, Software Development, Database Management, and Programming, offering a comprehensive foundation in computing and information technology. The curriculum provides a balance of theoretical knowledge and hands-on experience, ensuring students are well-prepared for the rapidly evolving IT industry.'
      ]"
      :image="lifeImageOne"
    />

    <!-- Component 3: Why Section (Text left, Phone right) -->
    <CourseWhySectionRight 
      title="Why B.Sc.CSIT Course in Nepal?"
      :paragraphs="[
        'The B.Sc.CSIT program in Nepal is designed for students who have completed their +2 levels or A-levels who has a strong background in science and mathematics and who want to pursue a career in the IT field. This four-year program covers key areas such as Networking, Artificial Intelligence, Software Development, Database Management, and Programming, offering a comprehensive foundation in computing and information technology. The curriculum provides a balance of theoretical knowledge and hands-on experience, ensuring students are well-prepared for the rapidly evolving IT industry.'
      ]"
      :image="lifeImageTwo"
    />

    <!-- Component 4: Course Specs Section -->
    <CourseSpecsSection program-slug="bsc-csit" />
  </div>
</template>

<script setup lang="ts">
import CourseHero from "~/components/programs/CourseHero.vue";
import CourseWhySectionLeft from "~/components/programs/CourseWhySectionLeft.vue";
import CourseWhySectionRight from "~/components/programs/CourseWhySectionRight.vue";
import CourseSpecsSection from "~/components/programs/CourseSpecsSection.vue";
import lifeImageOne from "~/assets/img/AG.png";
import lifeImageTwo from "~/assets/img/AGimage.png";

useHead({
  title: "B.Sc.CSIT Program | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: "Study BSc Computer Science & Information Technology at Ambition Guru College. A complete four-year program designed to develop industry-ready IT leaders in Nepal."
    }
  ]
});
</script>
