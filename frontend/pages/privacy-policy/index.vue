<template>
  <div
  >
    <div v-if="privacyPolicy" class="items-center web-container">
      <div class="mx-auto w-full flex flex-col rounded-md text-center">

        <span class="text-[28px] font-semibold leading-tight text-[#2E353E] md:text-[40px] mb-3">
          Privacy Policy
        </span>

        <div
          class="mb-10 flex justify-center items-center gap-3 text-sm text-gray-500"
        >
          <span>{{ formatDate(privacyPolicy.updated_at) }}</span>
        </div>
      </div>
      <div 
        class="max-w-[740px] mx-auto text-[#5C6A7C] P5-S privacy-content"
        v-html="privacyPolicy.value"
      />
    </div>
    <GetStartedSection />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { usePrivacyPolicyStore } from "~/stores/privacypolicy";

const privacyStore = usePrivacyPolicyStore();
const { privacyPolicy } = storeToRefs(privacyStore);

// Format date helper
const formatDate = (dateString: string) => {
  if (!dateString) return "";
  return dateString;
};

// Fetch privacy policy on component mount
onMounted(async () => {
  try {
    await privacyStore.getPrivacyPolicy();
  } catch (error) {
    console.error("Failed to load privacy policy:", error);
  }
});
</script>

<style scoped></style>