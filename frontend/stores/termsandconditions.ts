import { defineStore } from "pinia";
import { ref } from "vue";

export const useTermsAndConditionsStore = defineStore("termsandconditions", () => {
  const loading = ref(false);
  const termsAndConditions = ref([]);

  const getTermsAndConditions = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/terms-and-conditions");
      termsAndConditions.value = response.data.data || [];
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
