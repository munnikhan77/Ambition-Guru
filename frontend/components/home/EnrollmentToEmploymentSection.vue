<template>
  <EnrollmentToEmployment
    title="Enrollment to Employment"
    :backgroundImage="backgroundImage"
    actionLink="#"
    :testimonials="testimonialsData"
  />
</template>

<script setup lang="ts">
import EnrollmentToEmployment from "./EnrollmentToEmployment.vue";
import backgroundImage from "~/assets/img/Background.jpg";
import nancyAvatar from "~/assets/img/Nancy.png";
import sonitAvatar from "~/assets/img/sonit.png";
import mabinaAvatar from "~/assets/img/mabina.png";

const testimonialsData = [
  {
    name: "NANCY GUPTA",
    role: "English Mentor",
    company: "Sharda University",
    location: "Greater Noida, India",
    course: "B.Ed. — English Education",
    year: "Batch of 2022",
    text: "My experience at Sharda University is great and memorable. The mentors at Sharda University helped us enhance my academic and interpersonal skills. I am thankful to the Training & Placement Cell for connecting us with the right opportunities and guiding us throughout the journey. The campus culture, faculty support, and practical exposure truly shaped my career path.",
    avatar: nancyAvatar
  },
  {
    name: "SONIT MAN BUDDHACHARYA",
    role: "Web Developer",
    company: "TechNova Solutions",
    location: "Kathmandu, Nepal",
    course: "B.Tech — Computer Science & Engineering",
    year: "Batch of 2023",
    text: "My experience at Sharda University is great and memorable. The mentors at Sharda University helped us enhance my academic and interpersonal skills. I am thankful to the Training & Placement Cell for providing me with real-world projects and internship opportunities. The diverse learning environment and hands-on labs prepared me well for the tech industry.",
    avatar: sonitAvatar
  },
  {
    name: "NABINA SINGH",
    role: "Academic Content Creator",
    company: "EduReach Media",
    location: "New Delhi, India",
    course: "M.A. — Mass Communication",
    year: "Batch of 2021",
    text: "My experience at Sharda University is great and memorable. The mentors at Sharda University helped us enhance my academic and interpersonal skills. I am thankful to the Training & Placement Cell for the structured career guidance and industry exposure. The workshops, guest lectures, and internship placements gave me a competitive edge in content creation.",
    avatar: mabinaAvatar
  }
];
</script>
