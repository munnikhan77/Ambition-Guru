<template>
  <div class="flex flex-col min-h-screen overflow-x-hidden">
    <header class="py-4">
      <AppHeader />
    </header>

    <main class="py-6 flex-grow">
      <UContainer class="px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto">
        <slot />
      </UContainer>
    </main>

    <footer class="mt-8 bg-[#091D38]">
      <AppFooter />
    </footer>
  </div>
</template>

<script setup>
import AppHeader from "@/components/layouts/AppHeader.vue";
import AppFooter from "@/components/layouts/AppFooter.vue";
</script>
