import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

interface PrivacyPolicy {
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

export const usePrivacyPolicyStore = defineStore("privacypolicy", () => {
  const loading = ref(false);
  const privacyPolicy = ref<PrivacyPolicy | null>(null);

  const getPrivacyPolicy = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/privacy-policy");
      privacyPolicy.value = response.data.data || null;
      return privacyPolicy.value;
    } catch (err) {
      console.error("Error fetching privacy policy:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    privacyPolicy,
    getPrivacyPolicy,
  };
});
