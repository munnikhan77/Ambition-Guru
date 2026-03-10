<template>
  <div class="min-h-screen flex flex-col bg-white">
    <header class="w-full flex justify-center pt-10">
      <NuxtLink to="/">
        <img
          src="/assets/svgs/sociair-new-logo.svg"
          alt="SOCIAIR"
          class="h-10"
        />
      </NuxtLink>
    </header>

    <main class="grow flex flex-col items-center justify-center p-4">
      <div class="flex flex-col items-center">
        <div class="relative flex items-center justify-center scale-120">
          <client-only>
            <transition name="fade" mode="out-in">
              <Vue3Lottie
                :key="displayStep"
                :animationData="currentAnimation"
                :height="400"
                :width="400"
                :autoPlay="true"
                :loop="displayStep !== 4"
                @onComplete="onAnimationComplete"
              />
            </transition>
          </client-only>
        </div>

        <p
          v-if="displayStep === 4"
          class="text-gray-400 text-sm font-medium tracking-wide"
        >
          You're All Set!
        </p>
        <p
          class="mt-1.5 text-gray-400 text-sm font-medium tracking-wide text-center"
          v-html="stepText"
        ></p>
        <NuxtLink
          v-if="displayStep === 4"
          :to="registrationStore.userInvitationLink"
          class="w-full mt-6 flex items-center justify-center rounded-full bg-blue-600 py-3 text-lg font-semibold text-white transition duration-200 ease-in-out hover:bg-blue-700 active:scale-95"
        >
          Proceed ({{ countdown }}s)
        </NuxtLink>
      </div>
    </main>

    <div class="h-20"></div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from "vue";
import { Vue3Lottie } from "vue3-lottie";
import { useRegistrationStore } from "~/stores/registration";
import { useStepperStore } from "~/stores/stepperStore";

import { userCreationAnimation } from "~/assets/lottie/userCreationAnimation";
import { loadingAnimation } from "~/assets/lottie/loadingAnimation";
import { databaseMigrationAnimation } from "~/assets/lottie/databaseMigrationAnimation";
import { databaseSeedingAnimation } from "~/assets/lottie/databaseSeedingAnimation";
import { successAnimation } from "~/assets/lottie/successAnimation";

const registrationStore = useRegistrationStore();
const stepperStore = useStepperStore();

const ANIMATION_MIN_TIMES: Record<number, number> = {
  0: 10000,
  1: 4000,
  2: 4000,
  3: 5000,
  4: 0,
};

const ANIMATION_MAX_TIMES: Record<number, number | null> = {
  0: 12000,
  1: 10000,
  2: 10000,
  3: 10000,
  4: null,
};

const displayStep = ref(0);
const minTimeElapsed = ref(false);
const minTimeTimer = ref<ReturnType<typeof setTimeout> | null>(null);
const maxTimeTimer = ref<ReturnType<typeof setTimeout> | null>(null);

const rawStep = computed(() => {
  if (registrationStore.tenantCreationCompleted) return 4;
  if (registrationStore.userCreating) return 3;
  if (registrationStore.databaseSeeding) return 2;
  if (registrationStore.databaseMigrating) return 1;
  if (registrationStore.tenantCreationStarted) return 0;
  return 0;
});

const clearTimers = () => {
  if (minTimeTimer.value) {
    clearTimeout(minTimeTimer.value);
    minTimeTimer.value = null;
  }
  if (maxTimeTimer.value) {
    clearTimeout(maxTimeTimer.value);
    maxTimeTimer.value = null;
  }
};

const advanceToStep = (step: number) => {
  clearTimers();
  displayStep.value = step;
  minTimeElapsed.value = false;

  const minTime = ANIMATION_MIN_TIMES[step] ?? 0;
  minTimeTimer.value = setTimeout(() => {
    minTimeElapsed.value = true;
    if (rawStep.value > displayStep.value) {
      advanceToStep(rawStep.value);
    }
  }, minTime);

  const maxTime = ANIMATION_MAX_TIMES[step];
  if (maxTime !== null && maxTime !== undefined) {
    maxTimeTimer.value = setTimeout(() => {
      console.warn(`[Animation] Step ${step} hit max time of ${maxTime}ms`);
      if (rawStep.value > displayStep.value) {
        advanceToStep(rawStep.value);
      }
    }, maxTime);
  }

  if (step === 4) startCountdown();
};

watch(rawStep, (newRaw) => {
  if (newRaw > displayStep.value && minTimeElapsed.value) {
    advanceToStep(newRaw);
  }
});

onMounted(() => {
  advanceToStep(0);
});

onUnmounted(() => {
  clearTimers();
  clearInterval(countdownTimer.value);
});

const stepText = computed(() => {
  switch (displayStep.value) {
    case 0:
      return "Setting up your organization profile...";
    case 1:
      return "Migrating database...";
    case 2:
      return "Seeding database...";
    case 3:
      return "Loading resources...";
    case 4:
      return `
      <span class="text-gray-400 text-center">
        <div class="mb-1.5">Your workplace is ready.</div>
        <div>Click <strong class="text-blue-600">"Proceed"</strong> to start using the web application.</div>
      </span>
      `;
    default:
      return "";
  }
});

const currentAnimation = computed(() => {
  switch (displayStep.value) {
    case 0:
      return userCreationAnimation;
    case 1:
      return databaseMigrationAnimation;
    case 2:
      return databaseSeedingAnimation;
    case 3:
      return loadingAnimation;
    case 4:
      return successAnimation;
    default:
      return userCreationAnimation;
  }
});

const onAnimationComplete = () => {
  console.log(`[Animation] Step ${displayStep.value} animation completed`);
};

const countdown = ref(10);
const countdownTimer = ref<ReturnType<typeof setInterval>>();

const startCountdown = () => {
  countdown.value = 10;
  countdownTimer.value = setInterval(() => {
    countdown.value--;
    if (countdown.value === 0) {
      clearInterval(countdownTimer.value);
      localStorage.removeItem("tenantId");
      stepperStore.setCurrentStep(0);
      window.location.href = registrationStore.userInvitationLink;
    }
  }, 1000);
};

onMounted(() => {
  advanceToStep(0);

  const savedTenantId = localStorage.getItem("tenantId");
  if (savedTenantId) {
    if (!registrationStore.tenantId) {
      registrationStore.tenantId = savedTenantId;
    }
    registrationStore.listenForTenantSetupJob(savedTenantId);
  }
});

onUnmounted(() => {
  clearTimers();
  clearInterval(countdownTimer.value);
  stepperStore.setCurrentStep(0);
  localStorage.removeItem("tenantId");
});

definePageMeta({
  layout: "auth"
});
</script>

<style scoped>
:deep(canvas) {
  margin: 0 auto;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
