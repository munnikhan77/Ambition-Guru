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
              'h-1.5 w-8 rounded-full transition-colors duration-300 cursor-pointer',
              i <= stepperStore.currentStep - stepperStart + 1
                ? 'bg-blue-600'
                : 'bg-blue-100',
            ]"
            @click="handleStepClick(i)"
          ></div>
        </div>
        <span class="text-xs text-gray-400 font-medium">
          Step {{ stepperStore.currentStep - stepperStart + 1 }} of {{ stepperSteps }}
        </span>
      </div>

      <button
        class="px-12 py-2.5 rounded-full font-medium transition-all shadow-lg text-white cursor-pointer bg-blue-600 hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-blue-300 disabled:shadow-none disabled:hover:bg-blue-300"
        :disabled="isSubmitting || !props.canProceed"
        @click="finalizeRegistration"
      >
        {{ isLastStep ?  'Finalize' : 'Next' }}
      </button>
    </div>
  </footer>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { useStepperStore } from "~/stores/stepperStore";
import { useRegistrationStore } from "~/stores/registration";
import { useCustomToast } from "@/composables/useCustomToast";

const props = defineProps<{
  canProceed: boolean;
}>();

const stepperStart = 2;
const stepperStore = useStepperStore();
const registrationStore = useRegistrationStore();
const { Toast } = useCustomToast();
const isSubmitting = ref(false);

const stepperSteps = computed(() => stepperStore.totalSteps - stepperStart);
const isLastStep = computed(
  () => stepperStore.currentStep === stepperStore.totalSteps - 1,
);

const handleStepClick = (step: number) => {
  const actualStep = stepperStart + step - 1;

  if (actualStep <= stepperStore.currentStep) {
    stepperStore.setCurrentStep(actualStep);
    return;
  }
  
  if (props.canProceed) {
    stepperStore.setCurrentStep(actualStep);
  }
};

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

    const registrationId = response?.data?.id ?? response?.id;

    if (!registrationId) {
      return
    }
    if (registrationId) {
      await registrationStore.createTenant(registrationId);
    }    
    const tenantId = registrationStore.tenantId;
    localStorage.setItem('tenantId', tenantId);
    await navigateTo(`/register/${tenantId}`);
    registrationStore.clearLocal();
    stepperStore.clearLocal();
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Registration failed!";
    Toast.error(errorMessage);
  } finally {
    isSubmitting.value = false;
  }
};

</script>
