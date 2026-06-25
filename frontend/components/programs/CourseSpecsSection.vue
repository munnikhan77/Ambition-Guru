<template>
  <CourseSpecs :items="courseSpecs" :pdfLink="pdfLink" />
</template>

<script setup lang="ts">
import { computed } from "vue";
import CourseSpecs from "./CourseSpecs.vue";
import { useCourseStore } from "~/stores/course";

const courseStore = useCourseStore();

// Degree level number → label
const degreeLabel = (level: any) =>
  level ? (Number(level) > 3 ? "Masters" : "Bachelors") : "";

// Join an array of strings into a comma-separated value
const join = (arr: any) =>
  Array.isArray(arr) ? arr.join(", ") : (arr ?? "");

const pdfLink = computed(() => {
  const c = courseStore.raw;
  if (c?.pdf_link) return c.pdf_link;
  const slug = (c?.slug ?? "").toLowerCase();
  if (slug.includes("csit")) return "/documents/BSc-CSIT-Course-Structure.pdf";
  if (slug.includes("bca")) return "/documents/BCA-Course-Structure.pdf";
  if (slug.includes("bba")) return "/documents/BBA-Course-Structure.pdf";
  if (slug.includes("mba")) return "/documents/MBA-Course-Structure.pdf";
  return "/documents/BSc-CSIT-Course-Structure.pdf";
});

const courseSpecs = computed(() => {
  const c = courseStore.raw;
  if (!c) return [];

  return [
    { label: "Course Title",         value: c.title ?? "" },
    { label: "Abbreviation",         value: c.abbreviation ?? "" },
    { label: "University",           value: c.university ?? "" },
    { label: "Degree Level",         value: degreeLabel(c.degree_level) },
    { label: "Duration",             value: c.duration_year ? `${c.duration_year} Years` : "" },
    { label: "Field",                value: c.field ?? "" },
    { label: "Skills Gained",        value: join(c.skills_gained) },
    { label: "Career Opportunities", value: join(c.career_opportunities) },
    { label: "Learning Approach",    value: join(c.learning_approach) },
    { label: "Industry Demand",      value: join(c.industry_demand) },
  ].filter(item => item.value !== "");
});
</script>
