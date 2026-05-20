<template>
  <CampusChiefMessage 
    titlePrefix="Message from"
    titleHighlight="Campus Chief"
    :messageParagraphs="messageParagraphs"
    authorName="Prakash Pandey"
    authorTitle="Campus Chief, Ambition Guru College"
    chiefImage="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80"
  />
</template>

<script setup lang="ts">
import CampusChiefMessage from "./CampusChiefMessage.vue";

const messageParagraphs = [
  "Namaste, Future Tech Innovators!",
  "Welcome to the heart of Kathmandu and the beginning of your exciting professional career in tech, management, and leadership at Ambition Guru College. Affiliated with Rajarshi Janak University (RJU), we offer B.Sc.CSIT, BCA, BBA, and MBA programs that prepare you for the fast-paced agile industry."
];
</script>
