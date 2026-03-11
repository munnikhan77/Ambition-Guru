<template>
  <div>
    <UiToaster />
    <div>
      <slot />
    </div>
  </div>
</template>
<script setup lang="ts">
import UiToaster from "~/components/UiToaster.vue";
</script>
