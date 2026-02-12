import { defineStore } from "pinia"
import { ref } from "vue"

export const useStepperStore = defineStore("step", () => {
  const currentStep = useCookie<number>("currentStep", { 
    default: () => 0,
    maxAge: 60 * 60 * 24,
  })
  
  const totalSteps = ref(6)

  const nextStep = () => {
    if (currentStep.value < totalSteps.value) {
      currentStep.value++
    }
  }

  const prevStep = () => {
    if (currentStep.value > 0) {
      currentStep.value--
    }
  }

  const goToStep = (step: number) => {
    if (step >= 0 && step <= totalSteps.value) {
      currentStep.value = step
    }
  }

  const setCurrentStep = (step: number) => {
    if (step >= 0 && step <= totalSteps.value) {
      currentStep.value = step
    }
  }

  return {
    currentStep,
    totalSteps,
    nextStep,
    prevStep,
    goToStep,
    setCurrentStep
  }
})