<template>
  <footer class="w-full flex flex-col items-center px-10 py-8 border-t border-gray-50">
    <div class="w-full flex justify-between items-center max-w-6xl">
      <button
        :disabled="stepperStore.currentStep === 2"
        class="cursor-pointer px-10 py-2.5 rounded-full border border-blue-400 text-blue-500 font-medium hover:bg-blue-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        @click="stepperStore.prevStep"
      >
        Back
      </button>

      <div class="flex flex-col items-center gap-2">
        <div class="flex gap-2">
          <div
            v-for="i in stepperSteps"
            :key="i"
            :class="[
              'h-1.5 w-8 rounded-full transition-colors duration-300',
              i <= stepperStore.currentStep - stepperStart + 1 ? 'bg-blue-600' : 'bg-blue-100'
            ]"
          ></div>
        </div>
        <span class="text-xs text-gray-400 font-medium">
          Step {{ stepperStore.currentStep - stepperStart + 1 }} of {{ stepperSteps }}
        </span>
      </div>

      <button
        class="cursor-pointer px-12 py-2.5 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
        :disabled="isSubmitting"
        @click="finalizeRegistration"
      >
        {{ isLastStep ?  'Finalize' : 'Next' }}
      </button>
    </div>
  </footer>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import { useStepperStore } from "~/stores/stepperStore";
import { useRegistrationStore } from "~/stores/registration";
import { useCustomToast } from "@/composables/useCustomToast";

const stepperStart = 2;
const stepperStore = useStepperStore();
const registrationStore = useRegistrationStore();
const { Toast } = useCustomToast();
const isSubmitting = ref(false);

const stepperSteps = computed(() => stepperStore.totalSteps - stepperStart);
const isLastStep = computed(() => stepperStore.currentStep === stepperStore.totalSteps - 1);

const finalizeRegistration = async () => {
  if (!isLastStep.value) {
    stepperStore.nextStep();
    return;
  }

  isSubmitting.value = true;

  try {
    const response = await registrationStore.submitRegistration(
      registrationStore.registrationForm
    );

    const registrationId = response?.data?.data?.id;

    if (!registrationId) {
      throw new Error("Registration ID not returned from API");
    }

    stepperStore.currentStep = 6;
    await registrationStore.createTenant(registrationId);

    Toast.success("Registration finalized successfully!");
    registrationStore.clearLocal();
  } catch (error: any) {
    Toast.error(error?.message || "Registration failed!");
  } finally {
    isSubmitting.value = false;
  }
};

</script>
