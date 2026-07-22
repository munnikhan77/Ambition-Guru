import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useWebsiteInfoStore = defineStore("websiteinfo", () => {
  const loading = ref(false);
  const settings = ref<any[]>([]);
  const generalSettings = ref<Record<string, any>>({});
  const socialLinks = ref<any[]>([]);
  const popupSettings = ref<Record<string, any>>({});

  const fetchSettings = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/settings/all");
      const raw = response.data;
      const data = Array.isArray(raw) ? raw : (Array.isArray(raw?.data) ? raw.data : []);
      settings.value = data;

      // Parse general settings
      const generalGroup = data.find((g: any) => g.group_name === 'general');
      if (generalGroup && generalGroup.children_recursive) {
        generalGroup.children_recursive.forEach((field: any) => {
          generalSettings.value[field.key] = field.type === 'image' ? (field.media_path || field.value) : field.value;
        });
      }

      // Parse social links
      const socialGroup = data.find((g: any) => g.group_name === 'social');
      if (socialGroup && socialGroup.children_recursive) {
        const socialField = socialGroup.children_recursive.find((f: any) => f.key === 'social_links');
        if (socialField) {
          socialLinks.value = socialField.extra || [];
        }
      }

      // Parse popup settings
      const popupGroup = data.find((g: any) => g.group_name === 'popup');
      if (popupGroup && popupGroup.children_recursive) {
        popupGroup.children_recursive.forEach((field: any) => {
          popupSettings.value[field.key] = field.type === 'image' ? (field.media_path || field.value) : field.value;
        });
      }

    } catch (err) {
      console.error("Error fetching settings:", err);
    } finally {
      loading.value = false;
    }
  };



  return {
    loading,
    settings,
    generalSettings,
    socialLinks,
    popupSettings,
    fetchSettings,
  };
});
