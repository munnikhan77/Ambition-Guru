<template>
  <component
    :is="iconName"
    :variant="variant"
    :size="size"
    :type="type"
    :color="active ? activeColor : color"
  />
</template>

<script setup lang="ts">
  import type { Component } from "vue";

  interface Props {
    variant?: "stroke" | "duotone" | "solid" | "twotone" | "bulk";
    type?: "standard" | "rounded" | "sharp";
    color?: string;
    activeColor?: string;
    active?: boolean;
    size?: number;
    iconName: string | Component;
  }

  withDefaults(defineProps<Props>(), {
    variant: "stroke",
    type: "rounded",
    color: "#555353",
    activeColor: "#555353",
    active: false,
    size: 20,
  });
</script>
