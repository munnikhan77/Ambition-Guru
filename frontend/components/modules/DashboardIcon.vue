<template>
  <NuxtLink :to="to || '/'" class="items-center">
    <div :class="[imageClass, Class, borderColor, bgColor]">
      <img :class="[imageClass]" :src="imageSrc" />
      <div :class="[titleClass]">
        {{ title }}
      </div>
    </div>
  </NuxtLink>
</template>
<script setup lang="ts">
import { withDefaults, defineProps } from "vue";
const props = withDefaults(
  defineProps<{
    imageSrc?: string;
    title?: string;
    Class?: string;
    border?: string;

    buttonLabel?: string;
    buttonTo?: string;

    imageAlt?: string;
    imageClass?: string;

    titleClass?: string;

    button?: string;
    borderColor?: string;
    bgColor?: string;
    to?: string;
  }>(),
  {
    Class:
      "p-4 mt-2 flex w-[200px] h-[62px] items-center border border-[#DEEAFB] rounded-[24px] .P1-M  text-[#154687] font-semibold | ",
    title: "",
    titleClass: "text-[#154687] P1-M !font-semibold | ",
    buttonLabel: "",
    buttonTo: "",
    imageClass: "object-cover  mr-4",
    borderColor: "1px solid var(--ShadesofPrimary-100, #DEEAFB) |",
  }
);
</script>
