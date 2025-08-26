import { defineStore } from "pinia";
import { ref } from "vue";
import type { LoginResponse } from "~/interfaces/loginInterface";

export const useFormStore = defineStore("form", () => {
  const loading = ref(false);

  const submitContactForm = async (formData: {
    name: string;
    phone: string;
    email: string;
    message: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/contact-form", formData);
      return response.data;
    } catch (err) {
      console.error("Contact form error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const submitRequestDemo = async (formData: {
    name: string;
    email: string;
    company?: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/request-demo", formData);
      return response.data;
    } catch (err) {
      console.error("Request demo error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const login = async function login(payload: {
    username: string;
  }): Promise<LoginResponse | null> {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/auth/get-tenant", {
        params: payload,
      });
      const users = response.data.data || [];

      if (users.length > 0) {
        return { data: users, count: users.length }; 
      } else {
        return null; 
      }
    } catch (err) {
      console.error("Login error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    submitContactForm,
    submitRequestDemo,
    login,
  };
});
