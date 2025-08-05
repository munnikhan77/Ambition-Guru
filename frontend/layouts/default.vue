<template>
  <div class="flex flex-col min-h-screen">
    <header class="py-4">
      <AppHeader />
    </header>

    <main class="py-6 flex-grow">
      <UContainer class="">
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
