import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

interface TermsAndConditions {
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

export const useTermsAndConditionsStore = defineStore("termsandconditions", () => {
  const loading = ref(false);
  const termsAndConditions = ref<TermsAndConditions | null>(null);

  const getTermsAndConditions = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/terms-and-conditions");
      termsAndConditions.value = response.data.data || null;
      return termsAndConditions.value;
    } catch (err) {
      console.error("Error fetching terms and conditions:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    termsAndConditions,
    getTermsAndConditions,
  };
});
