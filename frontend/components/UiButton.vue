<template>
  <UButton
    :to="to"
    :label="label"
    class="bg-[#2374E1] hover:bg-[#1E63C7] px-[32px] py-[12px] text-white rounded-full w-fit |"
  />
</template>

<script setup lang="ts">
import { UButton } from "#components";

defineProps<{
  to: string;
  label: string;
}>();
</script>
