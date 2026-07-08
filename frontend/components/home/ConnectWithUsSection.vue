<template>
  <ConnectWithUs 
    title="Connect with Us" 
    :buttons="btnData" 
    :qrImage="qrImage"
    qrTextTop="Scan & Download" 
    qrTextBottom="Catalogue" 
  />
</template>

<script setup lang="ts">
import ConnectWithUs from "./ConnectWithUs.vue";
import qrImage from "~/assets/img/qr-code.png";

const btnData = [
  { label: "Contact Us", link: "/contact" },
  { label: "Apply Now", link: "/apply" }
];
</script>
