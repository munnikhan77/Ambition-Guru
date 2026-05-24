<template>
  <Vertical :data="verticalsData" />
</template>

<script setup lang="ts">
import Vertical from "./Vertical.vue";
import ambitionGuru from "~/assets/svgs/ambitionGuru.svg";

const verticalsData = {
  titlePrefix: "Our",
  titleHighlight: "Verticals",
  partners: [
    { name: "Ambition Guru", logoSrc: "assets/img/ambitionguru.png" },
    {
      name: "Rahamat Services Pvt. Ltd.",
      logoSrc: "/f1 2.png"
    },
    {
      name: "Tech Nepal",
      logoSrc: "/rahamat-removebg-preview 1.png"
    },
    { name: "Ambition Guru", logoSrc: ambitionGuru },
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
