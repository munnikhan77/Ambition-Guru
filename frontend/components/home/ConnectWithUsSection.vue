<template>
  <ConnectWithUs 
    title="Connect with Us" 
    :buttons="btnData" 
    qrImage="/qr_code.png" 
    qrTextTop="Scan & Download" 
    qrTextBottom="Catalogue" 
  />
</template>

<script setup lang="ts">
import ConnectWithUs from "./ConnectWithUs.vue";

const btnData = [
  { label: "Contact Us", link: "#" },
  { label: "Apply Now", link: "#" }
];
</script>
