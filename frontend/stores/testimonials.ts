import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useTestimonialStore = defineStore("testimonial", () => {
  const loading = ref(false);
  const testimonials = ref([]);

  const getTestimonials = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/testimonials");
      testimonials.value = response.data.data || [];
      return testimonials.value;
    } catch (err) {
      console.error("Error fetching testimonials:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    testimonials,
    getTestimonials,
  };
});
