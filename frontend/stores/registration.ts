import { defineStore } from "pinia";
import { ref } from "vue";
import type { RegistrationForm } from "~/interfaces/registrationInterface";

export const useRegistrationStore = defineStore("form", () => {
  const registrationForm = ref<RegistrationForm>({
    name: "",
    email: "",
    organization_name: "",
    full_name: "",
    mobile_number: "",
    domain_name: "",
    extra: {},
  });

  const loading = ref<boolean>(false);

  const STORAGE_KEY = "registration-form";
  const tenantCreated = ref(false);

  // Save to localStorage (browser only)
  const saveToLocal = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(registrationForm.value));
    }
  };

  // Restore from localStorage (browser only)
  const restoreFromLocal = () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        Object.assign(
          registrationForm.value,
          JSON.parse(saved) as RegistrationForm,
        );
      }
    }
  };

  // Clear localStorage (browser only)
  const clearLocal = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
    registrationForm.value = {
      name: "",
      email: "",
      organization_name: "",
      full_name: "",
      mobile_number: "",
      domain_name: "",
      extra: {},
    };
  };

  const generateOtp = async (formData: { name: string; email?: string }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/generate-otp", {
        name: formData.name,
        email: formData.email,
      });
      return response.data;
    } finally {
      loading.value = false;
    }
  };

  const verifyOtp = async (payload: { email: string; otp: string }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/verify-otp", payload);
      return response.data;
    } finally {
      loading.value = false;
    }
  };

  const checkDomainExist = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/check-domain-exist");
      return response.data;
    } finally {
      loading.value = false;
    }
  };
  const submitRegistration = async (payload: RegistrationForm) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/website/register", payload);
      return response.data;
    } finally {
      loading.value = false;
    }
  };

  const createTenant = async (registrationId: number) => {
    const { $api } = useNuxtApp();
    loading.value = true;

    try {
      const response = await $api.post(
        `/central/website/create-tenant/${registrationId}`,
      );
      tenantCreated.value = true;
      return response.data;
    } finally {
      loading.value = false;
    }
  };

  return {
    registrationForm,
    loading,
    saveToLocal,
    restoreFromLocal,
    clearLocal,
    generateOtp,
    verifyOtp,
    checkDomainExist,
    submitRegistration,
    createTenant,
    tenantCreated
  };
});
