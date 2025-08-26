<script setup lang="ts"></script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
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
