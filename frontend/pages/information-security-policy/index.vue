<template>
  <div
    style="
      background: linear-gradient(
        180.42deg,
        rgba(240, 248, 254, 0.04) -20.35%,
        rgba(240, 248, 254, 0.25) -4.93%,
        rgba(240, 248, 254, 0.35) 5.97%,
        rgba(254, 248, 243, 0.8) 70.36%,
        rgba(254, 248, 243, 0.6) 100.34%
      );
    "
  >
    <div class="items-center web-container">
      <div class="mx-auto w-full flex flex-col rounded-md">
        <CallToActionText
          title="Information Security"
          highlight="Policy"
          title-class="w-full mx-auto"
          description-class=" mb-4 text-[#73849B] P3"
          layout="center"
          class="mb-4"
        />

        <div
          class="mb-10 flex justify-center items-center gap-3 text-sm text-gray-500"
        >
          <span>May 7, 2026</span>
        </div>
      </div>
      <div>
        <img :src="informationSecurityImage" alt="Information Security Policy" class="mx-auto w-full sm:w-1/2" />
      </div>
    </div>
    <GetStartedSection />
  </div>
</template>

<script setup lang="ts">
import informationSecurityImage from "assets/img/information-security-policy.webp";
</script>

<style scoped></style>