<template>
  <WhyChooseTimeline
    title="Why Choose"
    highlight="Ambition Guru College"
    :steps="whyChooseSteps"
    :images="whyChooseImages"
  />
</template>

<script setup lang="ts">
import WhyChooseTimeline from './WhyChooseTimeline.vue';


const whyChooseSteps = [
  {
    title: "Admission",
    description: "Join a future-focused college where education goes beyond the classroom. Build practical skills, gain industry exposure, and prepare for a successful career from your very first semester.",
    featuredImage: "/journey-admission.png",
  },
  {
    title: "Study & Assignments",
    description: "Our practical learning approach combines classroom knowledge with assignments, projects, and presentations to build industry-ready skills. ",
    featuredImage: "/journey-study.png",
  },
  {
    title: "Training & Workshop",
    description: "Participate in bootcamps, workshops, and hands-on training conducted by college and our allied companies, including Ambition Guru, Sociair and YajTech, to build industry-ready skills. ",
    featuredImage: "/journey-training.png",
  },
  {
    title: "Learn & Earn",
    description: "Students who demonstrate the required skills and performance can access paid job opportunities with our allied companies while continuing their studies. ",
    featuredImage: "/journey-learn.png",
  },
  {
    title: "Graduate from AG",
    description: "Leave college with more than a degree. Graduate with practical experience, industry-ready skills, and the confidence to succeed in your career or build your own startup.",
    featuredImage: "/journey-graduate.png",
  },
];

// Flat pool of the 22 grid images, in on-page reading order (image 1 → 22).
// Positions 2, 6, 15 and 21 have no matching numbered photo, so they fall
// back to that stage's icon graphic instead of repeating another photo.
const whyChooseImages = [
  "/1.jpg",
  "/journey-admission.png",
  "/3.png",
  "/4.jpg",
  "/5.jpg",
  "/journey-study.png",
  "/7.png",
  "/8.jpg",
  "/9.JPG",
  "/10.JPG",
  "/11.jpg",
  "/12.jpg",
  "/13.png",
  "/14.png",
  "/journey-learn.png",
  "/16.jpg",
  "/17.jpg",
  "/18.jpg",
  "/19.jpg",
  "/20.jpg",
  "/journey-graduate.png",
  "/22.jpg",
];
</script>

<style></style>
