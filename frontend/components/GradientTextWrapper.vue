<template>
  <div
    class="bg-gradient-to-r from-[#2374E1] to-[#E234B1] bg-clip-text text-transparent inline-block"
  >
    {{ text }}
  </div>
</template>

<script setup lang="ts">
interface Props {
  text: string;
}

const props = defineProps<Props>();
</script>
