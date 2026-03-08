import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useStoryStore = defineStore("story", () => {
  const loading = ref(false);
  const stories = ref([]);

  const getStories = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/story");
      stories.value = response.data.data || [];
      return stories.value;
    } catch (err) {
      console.error("Error fetching stories:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    stories,
    getStories,
  };
});
