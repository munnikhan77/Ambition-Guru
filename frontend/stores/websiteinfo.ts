import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useWebsiteInfoStore = defineStore("websiteinfo", () => {
  const loading = ref(false);
  const contactInfo = ref([]);
  const socialInfo = ref([]);

  const getContactInfo = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/contact-info");
      contactInfo.value = response.data.data || [];
      return contactInfo.value;
    } catch (err) {
      console.error("Error fetching contact info:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getSocialInfo = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/social-links");
      socialInfo.value = response.data.data || [];
      return socialInfo.value;
    } catch (err) {
      console.error("Error fetching social info:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    contactInfo,
    socialInfo,
    getContactInfo,
    getSocialInfo,
  };
});
