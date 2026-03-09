import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
    import { ref } from "vue";
    
    export const useFaqStore = defineStore("faq", () => {
      const loading = ref(false);
      const faqs = ref([]);
    
      const getFaqs = async () => {
        const { $api } = useNuxtApp();
        loading.value = true;
        try {
          const response = await $api.get("/central/website/faqs");
          faqs.value = response.data.data || [];
          return faqs.value.reverse();
        } catch (err) {
          console.error("Error fetching FAQs:", err);
          throw err;
        } finally {
          loading.value = false;
        }
      };
    
      return {
        loading,
        faqs,
        getFaqs,
      };
    });
    