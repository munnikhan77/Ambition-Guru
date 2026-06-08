<template>
  <Vertical :data="verticalsData" />
</template>

<script setup lang="ts">
import Vertical from "./Vertical.vue";
import ambitionGuruLogo from "~/public/ambition.png";

const verticalsData = {
  titlePrefix: "Our",
  titleHighlight: "Verticals",
  partners: [
    { name: "Ambition Guru", logoSrc: ambitionGuruLogo },
    {
      name: "Rahamat Services Pvt. Ltd.",
      logoSrc: "/rahamat.png"
    },
    {
      name: "One Window Nepal",
      logoSrc: "/onewindow.png"
    },
    {
      name: "SIN Pvt. Ltd.",
      logoSrc: "/sttn.png"
    },
      {
      name: "Yaj Nepal",
      logoSrc: "/yaj.png"
    }
  ],
};
</script>
