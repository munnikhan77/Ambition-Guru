<template>
  <EnrollmentToEmployment
   v-if="testimonialsData.length > 0"
    title="Enrollment to Employment"
    :backgroundImage="backgroundImage"
    actionLink="#"
    :testimonials="testimonialsData"
  />
</template>

<script setup lang="ts">
import {ref,onMounted} from "vue";
import EnrollmentToEmployment from "./EnrollmentToEmployment.vue";
import backgroundImage from "~/assets/img/Background.jpg";
import nancyAvatar from "~/assets/img/Nancy.png";
import sonitAvatar from "~/assets/img/sonit.png";
import mabinaAvatar from "~/assets/img/mabina.png";


// const testimonialsData = [
//   {
//     name: "NANCY GUPTA",
//     role: "English Mentor",
//     company: "Ambition Guru",
//     location: "Kathmandu, Nepal",
//     course: "B.Ed. — English Education",
//     year: "Batch of 2022",
//     text: "Ambition Guru provided me with an excellent learning environment where I was able to strengthen both my teaching skills and confidence. The mentors were always supportive and encouraged continuous growth. The practical training sessions and guidance from experienced faculty played a significant role in shaping my career as an English mentor.",
//     avatar: nancyAvatar
//   },
//   {
//     name: "SONIT MAN BUDDHACHARYA",
//     role: "Web Developer",
//     company: "TechNova Solutions",
//     location: "Kathmandu, Nepal",
//     course: "B.Tech — Computer Science & Engineering",
//     year: "Batch of 2023",
//     text: "My journey at Ambition Guru was truly rewarding. The institution offered hands-on learning experiences, real-world projects, and continuous mentorship. The technical workshops and collaborative environment helped me develop the practical skills required to succeed in the software industry.",
//     avatar: sonitAvatar
//   },
//   {
//     name: "NABINA SINGH",
//     role: "Academic Content Creator",
//     company: "EduReach Media",
//     location: "Kathmandu, Nepal",
//     course: "M.A. — Mass Communication",
//     year: "Batch of 2021",
//     text: "Studying at Ambition Guru was an inspiring experience. The faculty members encouraged creativity, critical thinking, and effective communication. Through workshops, presentations, and industry interactions, I gained valuable insights that have greatly contributed to my career in academic content creation.",
//     avatar: mabinaAvatar
//   }
// ];

const testimonialsData = ref([]);

const { $api } = useNuxtApp();
const fetchTestimonials = async () => {
  try {
    const response = await $api.get('/site/testimonials');
    testimonialsData.value = response.data.data ?? response.data;
  } catch (error) {
    console.error('Error fetching testimonials:', error);
  }
};
onMounted(() => {
  fetchTestimonials();
});
</script>
