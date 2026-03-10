<template>
  <div>
    <component :is="currentStepComponent" />
  </div>
</template>

<script setup lang="ts">
import Register from "./common/Register.vue"
import OtpVerification from "./common/OtpVerification.vue"
import StepOne from "./common/StepOne.vue"
import StepTwo from "./common/StepTwo.vue"
import StepThree from "./common/StepThree.vue"
import StepFour from "./common/StepFour.vue"
// import FinalStep from "./common/FinalStep.vue"
import { useStepperStore } from "~/stores/stepperStore"
import { computed } from "vue"

const store = useStepperStore()

const steps = [
  Register,
  OtpVerification,
  StepOne,
  StepTwo,
  StepThree,
  StepFour,
  // FinalStep
]

const currentStepComponent = computed(() => steps[store.currentStep])

definePageMeta({
  layout: "auth",
  middleware: "tenant-stepper-guard-client",
})
</script>
