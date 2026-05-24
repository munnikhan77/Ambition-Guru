<template>
  <Vertical :data="verticalsData" />
</template>

<script setup lang="ts">
import Vertical from "./Vertical.vue";
import ambitionGuruLogo from "~/assets/img/ambitionguru.png";

const verticalsData = {
  titlePrefix: "Our",
  titleHighlight: "Verticals",
  partners: [
    { name: "Ambition Guru", logoSrc: ambitionGuruLogo },
    {
      name: "Rahamat Services Pvt. Ltd.",
      logoSrc: "/f1 2.png"
    },
    {
      name: "One Window Nepal",
      logoSrc: "/rahamat-removebg-preview 1.png"
    },
    {
      name: "Rahamat Services Pvt. Ltd.",
      logoSrc: "/rahamat-removebg-preview 1.png"
    },
    {
      name: "SIN Pvt. Ltd.",
      logoSrc: "/sttn-removebg-preview 1.png"
    },
  ],
};
</script>
