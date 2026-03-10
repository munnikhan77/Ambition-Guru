import { defineStore } from "pinia";
import { ref, watch, onMounted } from "vue";

export const useStepperStore = defineStore("stepperStore", () => {
  const currentStep = ref(0);
  const totalSteps = ref(6);

  onMounted(() => {
    const savedStep = localStorage.getItem("currentStep");
    if (savedStep !== null) {
      currentStep.value = Number(savedStep);
    }
  });

  watch(currentStep, (newStep) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("currentStep", String(newStep));
    }
  });

  const clearLocal = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentStep");
    }
  };

  const nextStep = () => {
    if (currentStep.value < totalSteps.value) {
      currentStep.value++;
    }
  };

  const prevStep = () => {
    if (currentStep.value > 0) {
      currentStep.value--;
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step <= totalSteps.value) {
      currentStep.value = step;
    }
  };

  const setCurrentStep = (step: number) => {
    if (step >= 0 && step <= totalSteps.value) {
      currentStep.value = step;
    }
  };

  return {
    currentStep,
    totalSteps,
    nextStep,
    prevStep,
    goToStep,
    setCurrentStep,
    clearLocal
  };
});
