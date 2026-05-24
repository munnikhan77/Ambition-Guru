<template>
  <OurFeatures 
    titlePrefix="Our" 
    titleHighlight="Features" 
    :features="featuresData" 
  />
</template>

<script setup lang="ts">
import OurFeatures from "./OurFeatures.vue";

const featuresData = [
  {
    title: "Live Class",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: "/feature-live.png"
  },
  {
    title: "Recorded Class",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: "/feature-recorded.png"
  },
  {
    title: "Assignment",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: "/feature-assignment.png"
  },
   {
    title: "Assignment",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: "/feature-assignment.png"
  },
   {
    title: "Assignment",
    description: "Real-time interaction between students and instructors. Students can ask questions, participate in discussions, and receive instant feedback on their work.",
    image: "/feature-assignment.png"
  }
];
</script>
