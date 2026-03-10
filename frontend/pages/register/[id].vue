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
                  :loop="displayStep !== 5"
                  @onComplete="onAnimationComplete"
              />
            </transition>
          </client-only>
        </div>

        <p
            v-if="displayStep === 5"
            class="text-gray-400 text-sm font-medium tracking-wide"
        >
          You're All Set!
        </p>
        <p
            class="mt-3 text-gray-600 text-lg font-medium tracking-wide text-center"
            v-html="stepText"
        ></p>
        <NuxtLink
            v-if="displayStep === 5"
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
import {computed, ref, watch, onMounted, onUnmounted} from "vue";
import {Vue3Lottie} from "vue3-lottie";
import {useRegistrationStore} from "~/stores/registration";
import {useStepperStore} from "~/stores/stepperStore";

import {userCreationAnimation} from "~/assets/lottie/userCreationAnimation";
import {loadingAnimation} from "~/assets/lottie/loadingAnimation";
import {databaseMigrationAnimation} from "~/assets/lottie/databaseMigrationAnimation";
import {databaseSeedingAnimation} from "~/assets/lottie/databaseSeedingAnimation";
import {successAnimation} from "~/assets/lottie/successAnimation";

const registrationStore = useRegistrationStore();
const stepperStore = useStepperStore();

const {currentStep} = storeToRefs(registrationStore);

const ANIMATION_MIN_TIMES: Record<number, number> = {
  0: 10000,
  1: 4000,
  2: 4000,
  3: 5000,
  4: 3000,
  5: 0,
};

const ANIMATION_MAX_TIMES: Record<number, number | null> = {
  0: 12000,
  1: 10000,
  2: 10000,
  3: 10000,
  4: 10000,
  5: null,
};

const displayStep = ref(1);
const minTimeElapsed = ref(false);
const minTimeTimer = ref<ReturnType<typeof setTimeout> | null>(null);
const maxTimeTimer = ref<ReturnType<typeof setTimeout> | null>(null);

const countdown = ref(10);
const countdownTimer = ref<ReturnType<typeof setInterval>>();

const rawStep = computed(() => {
  if (registrationStore.tenantCreationCompleted) return 5;
  if (registrationStore.userCreating) return 4;
  if (registrationStore.databaseSeeding) return 3;
  if (registrationStore.databaseMigrating) return 2;
  if (registrationStore.tenantCreationStarted) return 1;
  return 0;
});

const stepText = computed(() => {
  switch (displayStep.value) {
    case 1:
      return "Setting up your organization profile ...";
    case 2:
      return "Preparing your workspace ...";
    case 3:
      return "Setting up your account data ...";
    case 4:
      return "Almost there, loading your experience ...";
    case 5:
      return `
     <span class="text-gray-600 text-center">
  <div class="mb-3">Your workspace is all set and ready to go.</div>
  <div>You will be redirected shortly. If not, click <strong class="text-blue-600">"Proceed"</strong> to continue.</div>
</span>
      `;
    default:
      return "";
  }
});

const currentAnimation = computed(() => {
  switch (displayStep.value) {
    case 1:
      return userCreationAnimation;
    case 2:
      return databaseMigrationAnimation;
    case 3:
      return databaseSeedingAnimation;
    case 4:
      return loadingAnimation;
    case 5:
      return successAnimation;
    default:
      return userCreationAnimation;
  }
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

  if (step === 5) startCountdown();
};

watch(rawStep, (newRaw) => {
  if (newRaw > displayStep.value && minTimeElapsed.value) {
    advanceToStep(newRaw);
  }
});

const onAnimationComplete = () => {
  console.log(`[Animation] Step ${displayStep.value} animation completed`);
};

const startCountdown = () => {
  countdown.value = 10;
  countdownTimer.value = setInterval(() => {
    countdown.value--;
    if (countdown.value === 0) {
      clearInterval(countdownTimer.value);
      stepperStore.setCurrentStep(0);
      window.location.href = registrationStore.userInvitationLink;
    }
  }, 1000);
};

onMounted(async () => {
  const savedTenantId = localStorage.getItem("tenantId");
  if (savedTenantId) {
    await registrationStore.getCurrentStep(savedTenantId);
    advanceToStep(currentStep.value);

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
