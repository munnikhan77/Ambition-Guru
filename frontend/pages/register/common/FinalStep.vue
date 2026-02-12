<template>
  <div class="min-h-screen flex flex-col bg-white">
    <header class="w-full flex justify-center pt-10">
      <img src="/assets/svgs/sociair-new-logo.svg" alt="SOCIAIR" class="h-10" />
    </header>

    <main class="flex-grow flex flex-col items-center justify-center p-4">
      <div class="flex flex-col items-center">
        <div class="relative flex items-center justify-center">
          <client-only>
            <Vue3Lottie
              v-if="currentStep === 0"
              :animationData="userCreationAnimation"
              :height="400"
              :width="400"
              loop
              autoPlay
              class="scale-125"
            />

            <Vue3Lottie
              v-if="currentStep === 1"
              :animationData="loadingAnimation"
              :height="370"
              :width="370"
              loop
              autoPlay
            />

            <Vue3Lottie
              v-if="currentStep === 2"
              :animationData="successAnimation"
              :height="400"
              :width="400"
              loop
              autoPlay
            />
          </client-only>
        </div>

        <h1 v-if="currentStep === 2">You’re All Set!</h1>
        <p class="mt-8 text-gray-400 text-sm font-medium tracking-wide">
          {{ stepText }}
        </p>
        <button
          v-if="currentStep === 2"
          class="bg-[#2374E1] text-white rounded-full py-3 text-lg font-medium w-full mt-2 cursor-pointer"
        >
          Procced
        </button>
      </div>
    </main>

    <div class="h-20"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { Vue3Lottie } from "vue3-lottie";
import { useRegistrationStore } from "~/stores/registration";

import { userCreationAnimation } from "~/assets/lottie/userCreationAnimation";
import { loadingAnimation } from "~/assets/lottie/loadingAnimation";
import { successAnimation } from "~/assets/lottie/successAnimation";

const currentStep = ref(0);
const registrationStore = useRegistrationStore();

const stepText = computed(() => {
  if (currentStep.value === 0) return "Setting up your organization profile...";
  if (currentStep.value === 1) return "Finalizing...";
  if (currentStep.value === 2)
    return "Your workplace is ready. Click “Proceed” to start using the web application.";
  return "";
});

const wait = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));

onMounted(async () => {
  // Show first animation for 20 seconds
  await wait(20000);
  currentStep.value = 1;
});

// 🔥 When tenant is created → show success animation
watch(
  () => registrationStore.tenantCreated,
  (val) => {
    if (val) {
      currentStep.value = 2;
    }
  }
);

</script>

<style scoped>
:deep(canvas) {
  margin: 0 auto;
}
</style>
