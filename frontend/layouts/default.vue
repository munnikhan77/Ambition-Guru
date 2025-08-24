<template>
  <div class="flex flex-col min-h-screen bg-white max-w-[100vw]">
    <header class="py-4">
      <AppHeader />
    </header>

    <main class="py-6 flex-grow">
      <slot />  
    </main>

    <footer class="bg-[#091D38]">
      <AppFooter />
    </footer>
  </div>
</template>

<script setup>
import AppHeader from "@/components/layouts/AppHeader.vue";
import AppFooter from "@/components/layouts/AppFooter.vue";
</script>
