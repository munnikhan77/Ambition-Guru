import { defineStore } from "pinia";
import { ref } from "vue";
import type { LoginResponse } from "~/interfaces/loginInterface";

export const useFormStore = defineStore("form", () => {
  const loading = ref(false);
  const isPasswordModalVisible = ref(false);

  const checkAdminAccess = (): boolean => {
    const access = localStorage.getItem("adminAccess");
    return access === "true";
  };

  const requireAdminAccess = (): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      if (checkAdminAccess()) {
        resolve(true);
        return;
      }

      isPasswordModalVisible.value = true;

      const handlePasswordSuccess = () => {
        isPasswordModalVisible.value = false;
        window.removeEventListener("adminAccessGranted", handlePasswordSuccess);
        resolve(true);
      };

      const handlePasswordCancel = () => {
        isPasswordModalVisible.value = false;
        window.removeEventListener("adminAccessGranted", handlePasswordSuccess);
        window.removeEventListener(
          "adminAccessCancelled",
          handlePasswordCancel
        );
        reject(new Error("Access denied"));
      };

      window.addEventListener("adminAccessGranted", handlePasswordSuccess);
      window.addEventListener("adminAccessCancelled", handlePasswordCancel);
    });
  };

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

  const getContactForm = async (params?: Record<string, any>) => {
    const hasAccess = await requireAdminAccess();
    if (!hasAccess) return { data: [] };

    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/auth/contact-form", { params });
      return response.data;
    } catch (err) {
      console.error("Get contact form error:", err);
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

  const getRequestDemo = async (params?: Record<string, any>) => {
    const hasAccess = await requireAdminAccess();
    if (!hasAccess) return { data: [] };

    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/auth/request-demo", { params });
      return response.data;
    } catch (err) {
      console.error("Get request demo error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const login = async function login(payload: {
    username: string;
    description?: string;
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

  const deleteAccount = async (payload: {
    mobile_number: string;
    description: string;
    tenant_id: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/delete-tenant", payload);
      return response.data;
    } catch (err) {
      console.error("Delete account error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const verifyAndDeleteAccount = async (payload: {
    mobile_number: string;
    otp: string;
    tenant_id: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/verify-delete", payload);
      return response.data;
    } catch (err) {
      console.error("Verify and delete account error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    submitContactForm,
    submitRequestDemo,
    getRequestDemo,
    getContactForm,
    login,
    deleteAccount,
    isPasswordModalVisible,
    checkAdminAccess,
    requireAdminAccess,
    verifyAndDeleteAccount,
  };
});
