<template>
  <CourseSpecs :items="courseSpecs" :pdfLink="pdfLink" />
</template>

<script setup lang="ts">
import { computed } from "vue";
import CourseSpecs from "./CourseSpecs.vue";

const props = withDefaults(
  defineProps<{
    programSlug?: string;
  }>(),
  {
    programSlug: "bsc-csit"
  }
);

// Map course-specific PDF links
const pdfLink = computed(() => {
  const slug = props.programSlug.toLowerCase();
  if (slug.includes("csit")) {
    return "file:///home/munnikhan/Downloads/Final-CSIT-Curriculum-2025.pdf";
  }
  if (slug.includes("bca")) {
    return "file:///home/munnikhan/Downloads/Final-BCA-Curriculum-2025.pdf";
  }
  if (slug.includes("bba")) {
    return "file:///home/munnikhan/Downloads/Final-BBA-Curriculum-2025.pdf";
  }
  if (slug.includes("mba")) {
    return "file:///home/munnikhan/Downloads/Final-MBA-Curriculum-2025%20(6).pdf";
  }
  return "file:///home/munnikhan/Downloads/Final-MBA-Curriculum-2025%20(6).pdf";
});

// Map course-specific details matching mockups
const courseSpecs = computed(() => {
  const slug = props.programSlug.toLowerCase();
  
  if (slug.includes("bca")) {
    return [
      { label: "Course Title", value: "Bachelor of Computer Applications" },
      { label: "Abbreviation", value: "BCA" },
      { label: "University", value: "Rajarshi Janak University" },
      { label: "Degree Level", value: "Bachelors" },
      { label: "Duration", value: "4 years" },
      { label: "Field", value: "Information Technology" },
      { label: "Skills Gained", value: "Computer Applications, Programming, Software Development" },
      { label: "Career Opportunities", value: "Software Developer, Programmer, IT Professional" },
      { label: "Learning Approach", value: "Coursework, Hands-on Projects, Internships" },
      { label: "Industry Demand", value: "Web Development, Cyber Security, Cloud Computing" }
    ];
  }
  
  if (slug.includes("bba")) {
    return [
      { label: "Course Title", value: "Bachelor of Business Administration" },
      { label: "Abbreviation", value: "BBA" },
      { label: "University", value: "Rajarshi Janak University" },
      { label: "Degree Level", value: "Bachelors" },
      { label: "Duration", value: "4 years (8 semesters)" },
      { label: "Field", value: "Business & Management" },
      { label: "Skills Gained", value: "Leadership, Communication, Financial Management, Marketing, Entrepreneurship" },
      { label: "Career Opportunities", value: "Business Manager, HR Specialist, Marketing Executive, Entrepreneur, Consultant" },
      { label: "Learning Approach", value: "Case Studies, Group Projects, Presentations, Internships, Research" },
      { label: "Industry Demand", value: "Banking, Marketing, Entrepreneurship, Corporate Management, Consulting" }
    ];
  }

  if (slug.includes("mba")) {
    return [
      { label: "Course Title", value: "Master of Business Administration" },
      { label: "Abbreviation", value: "MBA" },
      { label: "University", value: "Rajarshi Janak University" },
      { label: "Degree Level", value: "Masters" },
      { label: "Duration", value: "2 years" },
      { label: "Field", value: "Business & Management" },
      { label: "Skills Gained", value: "Leadership, Strategic Thinking, Financial Management, Marketing" },
      { label: "Career Opportunities", value: "Business Analyst, Manager, Consultant, Entrepreneur" },
      { label: "Learning Approach", value: "Case Studies, Group Projects, Internships, Research" },
      { label: "Industry Demand", value: "Corporate Leadership, Banking, Marketing, Consulting" }
    ];
  }

  // Default: BSc CSIT
  return [
    { label: "Course Title", value: "Bachelor of Science in Computer Science and Information Technology" },
    { label: "Abbreviation", value: "BSc CSIT" },
    { label: "University", value: "Rajarshi Janak University" },
    { label: "Degree Level", value: "Bachelors" },
    { label: "Duration", value: "4 years (8 semesters)" },
    { label: "Field", value: "Computer Science & Information Technology" },
    { label: "Skills Gained", value: "Programming, Web Development, Software Engineering, Database Management, Networking, Cybersecurity" },
    { label: "Career Opportunities", value: "Software Developer, Web Developer, IT Officer, System Analyst, Network Administrator, Cybersecurity Specialist" },
    { label: "Learning Approach", value: "Lectures, Lab Sessions, Projects, Internships, Research" },
    { label: "Industry Demand", value: "Software Engineering, AI & Machine Learning, Data Science, Cloud Computing, Cybersecurity" }
  ];
});
</script>
