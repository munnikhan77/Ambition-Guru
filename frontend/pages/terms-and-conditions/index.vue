<template>
  <div
  >
    <div v-if="termsAndConditions" class="items-center web-container">
      <div class="mx-auto w-full flex flex-col rounded-md">
        <span class="text-[28px] font-semibold leading-tight text-[#2E353E] md:text-[40px] mb-3 text-center">
          Terms and Conditions
        </span>

        <div
          class="mb-10 flex justify-center items-center gap-3 text-sm text-gray-500"
        >
          <span>{{ formatDate(termsAndConditions.updated_at) }}</span>
        </div>
      </div>
      <div 
        class="max-w-[740px] mx-auto text-[#5C6A7C] P5-S terms-content"
        v-html="termsAndConditions.value"
      />
    </div>
    <GetStartedSection />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useTermsAndConditionsStore } from "~/stores/termsandconditions";

const termsStore = useTermsAndConditionsStore();
const { termsAndConditions } = storeToRefs(termsStore);

// Format date helper
const formatDate = (dateString: string) => {
  if (!dateString) return "";
  return dateString;
};

// Fetch terms and conditions on component mount
onMounted(async () => {
  try {
    await termsStore.getTermsAndConditions();
  } catch (error) {
    console.error("Failed to load terms and conditions:", error);
  }
});
</script>

<style scoped></style>