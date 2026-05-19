import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

interface childSafetyStandards {
  id: number;
  title: string;
  key: string;
  value: string;
  is_default: number;
  created_by: string | null;
  updated_by: string | null;
  extra: Record<string, unknown> | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export const usechildSafetyStore = defineStore("childsafetystandards", () => {
  const loading = ref(false);
  const childSafetyStandards = ref<childSafetyStandards | null>(null);

  const getChildSafetyStandards = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/child-safety-standards");
      childSafetyStandards.value = response.data.data || null;
      return childSafetyStandards.value;
    } catch (err) {
      console.error("Error fetching child safety standards:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    childSafetyStandards,
    getChildSafetyStandards,
  };
});
