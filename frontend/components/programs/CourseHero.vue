<template>
  <CommonHero
    :titlePrefix="titlePrefix"
    :titleHighlight="titleHighlight"
    :titleSuffix="subtitle"
    description="AG College fosters innovation, collaboration, and growth — empowering students to build elite professional profiles in tech."
    imageSrc="https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80"
    imageAlt="Student reading book"
  />
</template>

<script setup lang="ts">
import { computed } from "vue";
import CommonHero from "~/components/common/CommonHero.vue";

const props = withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
  }>(),
  {
    title: "BSc Computer Science & Information Technology",
    subtitle: "Bachelors | 4 years"
  }
);

// Dynamically split course title for common hero alignment
const titlePrefix = computed(() => {
  const parts = props.title.split(" ");
  if (parts.length > 2) {
    return parts.slice(0, parts.length - 2).join(" ");
  }
  return parts[0] || "";
});

const titleHighlight = computed(() => {
  const parts = props.title.split(" ");
  if (parts.length > 2) {
    return parts.slice(parts.length - 2).join(" ");
  }
  return parts.slice(1).join(" ") || "";
});
</script>
