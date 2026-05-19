<template>
  <div
    style="
      background: linear-gradient(
        180.42deg,
        rgba(240, 248, 254, 0.04) -20.35%,
        rgba(240, 248, 254, 0.25) -4.93%,
        rgba(240, 248, 254, 0.35) 5.97%,
        rgba(254, 248, 243, 0.8) 70.36%,
        rgba(254, 248, 243, 0.6) 100.34%
      );
    "
  >
    <div v-if="childSafetyStandards" class="items-center web-container">
      <div class="mx-auto w-full flex flex-col rounded-md">
        <CallToActionText
          title="Child Safety"
          highlight="Standards"
          title-class="w-full mx-auto"
          descriptionClass=" mb-4 text-[#73849B] P3"
          layout="center"
          class="mb-4"
        />

        <div
          class="mb-10 flex justify-center items-center gap-3 text-sm text-gray-500"
        >
          <span>{{ formatDate(childSafetyStandards.updated_at) }}</span>
        </div>
      </div>
      <div 
        class="max-w-[740px] mx-auto text-[#5C6A7C] P5-S privacy-content"
        v-html="childSafetyStandards.value"
      />
    </div>
    <GetStartedSection />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { usechildSafetyStore } from "~/stores/childsafetystandards";

const childSafetyStore = usechildSafetyStore();
const { childSafetyStandards } = storeToRefs(childSafetyStore);

// Format date helper
const formatDate = (dateString: string) => {
  if (!dateString) return "";
  return dateString;
};

// Fetch child safety standards on component mount
onMounted(async () => {
  try {
    await childSafetyStore.getChildSafetyStandards();
  } catch (error) {
    console.error("Failed to load child safety standards:", error);
  }
});
</script>

<style scoped></style>