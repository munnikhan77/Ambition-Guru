<template>
  <EnrollmentToEmployment
    title="Enrollment to Employment"
    :backgroundImage="backgroundImage"
    actionText="Read more success stories"
    actionLink="#"
    :testimonials="testimonialsData"
  />
</template>

<script setup lang="ts">
import EnrollmentToEmployment from "./EnrollmentToEmployment.vue";
import backgroundImage from "~/assets/img/Background.jpg";

const testimonialsData = [
  {
    name: "NANCY GUPTA",
    role: "English Mentor",
    text: "My experience at Sharda University is great and memorable. The mentors at Sharda University helped us enhance my academic and interpersonal skills. I am thankful to Training & Placement c...",
    avatar: "assets/img/Nancy.png"
  },
  {
    name: "SONIT MAN BUDDHACHARYA",
    role: "Web Developer",
    text: "My experience at Sharda University is great and memorable. The mentors at Sharda University helped us enhance my academic and interpersonal skills. I am thankful to Training & Placement c...",
    avatar: "assets/img/sonit.png"
  },
  {
    name: "NABINA SINGH",
    role: "Academic Content Creator",
    text: "My experience at Sharda University is great and memorable. The mentors at Sharda University helped us enhance my academic and interpersonal skills. I am thankful to Training & Placement c...",
    avatar: "assets/img/mabina.png"
  }
];
</script>
