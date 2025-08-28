<template>
  <div>
    <UiToaster />

    <div class="flex flex-col min-h-screen bg-white max-w-[100vw]">
      <header class="py-4">
        <AppHeader />
      </header>

      <main class="pt-10 flex-grow">
        <slot />
      </main>

      <footer class="bg-[#091D38]">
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
