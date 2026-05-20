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
    { name: "Ambition Guru", logoSrc: ambitionGuru },
    {
      name: "Rahamat Services Pvt. Ltd.",
      logoSrc: "https://placehold.co/160x64/ffffff/333333?text=Rahamat+Services"
    },
    {
      name: "SIN Pvt. Ltd.",
      logoSrc: "https://placehold.co/160x64/ffffff/333333?text=SIN+Pvt.+Ltd."
    },
    {
      name: "Tech Nepal",
      logoSrc: "https://placehold.co/160x64/ffffff/333333?text=Tech+Nepal"
    },
    { name: "Ambition Guru", logoSrc: ambitionGuru },
    {
      name: "Rahamat Services Pvt. Ltd.",
      logoSrc: "https://placehold.co/160x64/ffffff/333333?text=Rahamat+Services"
    },
    {
      name: "SIN Pvt. Ltd.",
      logoSrc: "https://placehold.co/160x64/ffffff/333333?text=SIN+Pvt.+Ltd."
    },
  ],
};
</script>
