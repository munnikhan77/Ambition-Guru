<template>
  <OurFeatures 
    titlePrefix="Our" 
    titleHighlight="Features" 
    :features="featuresData" 
  />
</template>

<script setup lang="ts">
import OurFeatures from "./OurFeatures.vue";
import youngImage from "~/assets/img/young.png";
import recordedClassImage from "~/assets/img/image2.png";
import assignmentImage from "~/assets/img/image3.png";

const featuresData = [
  {
    title: "Live Class",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: youngImage
  },
  {
    title: "Recorded Class",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: recordedClassImage
  },
  {
    title: "Assignment",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: assignmentImage
  },
   {
    title: "Assignment",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: youngImage
  },
   {
    title: "Assignment",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: assignmentImage
  }
];
</script>
