<template>
  <div>
    <UiToaster />

    <div class="flex flex-col min-h-screen bg-white max-w-[100vw]">
      <!-- Header is fixed/overlay — no layout space needed -->
      <AppHeader />

      <!-- main starts from the very top so hero can be full-viewport -->
      <main class="flex-grow">
        <slot />
      </main>

      <footer class="bg-white">
        <AppFooter />
      </footer>
    </div>
  </div>
</template>

<script setup>
  import AppFooter from "@/components/layouts/AppFooter.vue";
  import AppHeader from "@/components/layouts/AppHeader.vue";
  import UiToaster from "~/components/UiToaster.vue";
</script>
