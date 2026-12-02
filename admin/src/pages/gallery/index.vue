<template>
  <UiPermission :permissions="['view-galleries']">
    <GalleryListComponent />
  </UiPermission>
</template>

<script lang="ts" setup>
import GalleryListComponent from 'src/components/list/gallery/GalleryListComponent.vue'
</script>
