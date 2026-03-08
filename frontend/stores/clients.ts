import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useClientStore = defineStore("client", () => {
  const loading = ref(false);
  const clients = ref([]);

  const getClients = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/clients");
      clients.value = response.data.data || [];
      return clients.value;
    } catch (err) {
      console.error("Error fetching clients:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    clients,
    getClients,
  };
});
