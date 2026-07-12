import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useCourseStore = defineStore("course", () => {
  const loading = ref(false);
  const raw = ref<Record<string, any> | null>(null);

  const fetchCourse = async (slug: string) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const res = await $api.get(`site/course/${slug}`);
      raw.value = res.data?.data ?? null;
      console.log('show', raw.value)
    } catch (err) {
      console.error("Failed to fetch course:", err);
      raw.value = null;
    } finally {
      loading.value = false;
    }
  };

  const clear = () => {
    raw.value = null;
  };

  return { loading, raw, fetchCourse, clear };
});
