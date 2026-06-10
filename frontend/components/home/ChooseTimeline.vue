<template>
  <WhyChooseTimeline
    title="Why Choose"
    highlight="Ambition Guru College"
    :steps="whyChooseSteps"
  />
</template>

<script setup lang="ts">
import WhyChooseTimeline from './WhyChooseTimeline.vue';


const whyChooseSteps = [
  {
    title: "Admission",
    description: "Through partnerships with global companies like Advanced Pedagogy and London Metropolitan University, we provide Nepalese students with world-class opportunities, empowering them with skills.",
    featuredImage: "/journey-admission.png",
    bg1: "/journey-study.png",
    bg2: "/journey-learn.png",
    bg3: "/journey-graduate.png",
  },
  {
    title: "Study & Assignments",
    description: "Through partnerships with global companies like Advanced Pedagogy and London Metropolitan University, we provide Nepalese students with world-class opportunities, empowering them with skills.",
    featuredImage: "/journey-study.png",
    bg1: "",
    bg2: "/journey-training.png",
    bg3: "/journey-admission.png",
  },
  {
    title: "Training & Workshop",
    description: "Through partnerships with global companies like Advanced Pedagogy and London Metropolitan University, we provide Nepalese students with world-class opportunities, empowering them with skills.",
    featuredImage: "/journey-training.png",
    bg1: "/journey-graduate.png",
    bg2: "/journey-study.png",
    bg3: "",
  },
  {
    title: "Learn & Earn",
    description: "Through partnerships with global companies like Advanced Pedagogy and London Metropolitan University, we provide Nepalese students with world-class opportunities, empowering them with skills.",
    featuredImage: "/journey-learn.png",
    bg1: "/journey-admission.png",
    bg2: "/journey-training.png",
    bg3: "/journey-study.png",
  },
  {
    title: "Graduate from AG",
    description: "Through partnerships with global companies like Advanced Pedagogy and London Metropolitan University, we provide Nepalese students with world-class opportunities, empowering them with skills.",
    featuredImage: "/journey-graduate.png",
    bg1: "/journey-learn.png",
    bg2: "/journey-study.png",
    bg3: "/journey-admission.png",
  },
];
</script>

<style></style>
