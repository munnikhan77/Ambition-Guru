<script setup lang="ts">
import { useWebsiteInfoStore } from "@/stores/websiteinfo";
import { onMounted } from "vue";

const websiteInfoStore = useWebsiteInfoStore();

const faviconHref = computed(() => websiteInfoStore.generalSettings?.favicon || "/favicon.ico");

useHead({
  link: [
    {
      key: "favicon",
      rel: "icon",
      href: faviconHref,
    },
  ],
});

await useAsyncData('website-settings', () => websiteInfoStore.fetchSettings());
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage
        v-motion
        :initial="{ opacity: 0, x: 50 }"
        :enter="{ opacity: 1, x: 0 }"
        :leave="{ opacity: 0, x: -50 }"
      />
    </NuxtLayout>
  </div>
</template>

<style>
/* Target the button's active state */
.custom-button:active {
  background-color: transparent !important; /* Or set to a specific color */
  box-shadow: none !important;
  color: inherit !important;
  /* user--select: none; */
}

/* For browsers that use ::selection for this effect */
.custom-button::selection {
  background-color: transparent !important;
  color: inherit !important;
}
</style>
