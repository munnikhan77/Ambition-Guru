<template>
  <div class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
    <div class="w-full max-w-md flex flex-col items-center">
      <!-- Header -->
      <div class="flex flex-col items-center mb-8">
        <NuxtLink to="/">
          <img
            src="/assets/svgs/sociair-new-logo.svg"
            alt="Logo"
            class="w-80"
          />
          <p class="text-xl font-bold text-gray-700 pl-1">
            <span
              class="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent"
            >
              Super App
            </span>
            For Your Businesses
          </p>
        </NuxtLink>
      </div>

      <!-- Body -->
      <div class="w-full flex flex-col items-center">
        <h2 class="text-[22px] font-bold text-[#475569] mb-8">
          Login Your Account
        </h2>

        <form class="w-full flex flex-col gap-5" @submit.prevent="handleLogin">
          <!-- Username / Email / Phone -->
          <div class="flex flex-col gap-1.5">
            <label class="text-[#64748B] text-[13px] font-medium ml-1">
              Enter login credentials
            </label>
            <input
              v-model="username"
              type="text"
              placeholder="Enter your username, email or phone"
              class="w-full border border-[#E2E8F0] rounded-full px-5 py-4.5 text-sm outline-none focus:border-blue-400 placeholder:text-gray-300 transition-colors"
            />
          </div>

          <!-- Login Button -->
          <button
            type="submit"
            class="cursor-pointer mt-2 bg-[#2563EB] hover:bg-blue-700 text-white rounded-full py-4.5 text-[15px] font-semibold w-full transition-all shadow-sm"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? "Logging in..." : "Login" }}
          </button>
        </form>

        <!-- Register Link -->
        <div class="mt-6 text-center">
          <p class="text-[13px] text-[#64748B] font-medium">
            Don't have an account?
            <button
              class="text-[#3B82F6] font-bold hover:underline ml-0.5 cursor-pointer"
              @click="$router.push('/register')"
            >
              Register
            </button>
          </p>
        </div>
      </div>

      <!-- Footer -->
      <footer class="mt-20 text-[11px] text-gray-400">
        Copyright © Sociair {{ new Date().getFullYear() }}.
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useCustomToast } from "@/composables/useCustomToast";
import { useFormStore } from "@/stores/forms";

const props = defineProps<{
  nextStep: (tenants: any[], username: string) => void;
  prevStep?: () => void;
}>();

const username = ref("");
const isSubmitting = ref(false);
const { Toast } = useCustomToast();
const formStore = useFormStore();

const validateInput = (input: string) => {
  const trimmed = input.trim();
  if (!trimmed)
    return {
      isValid: false,
      message: "Please enter your username, email or phone number",
    };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(trimmed)) return { isValid: true, type: "email" };

  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
  if (phoneRegex.test(trimmed)) return { isValid: true, type: "phone" };

  const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
  if (usernameRegex.test(trimmed)) return { isValid: true, type: "username" };

  return {
    isValid: false,
    message: "Enter a valid username, email or phone number",
  };
};

const handleLogin = async () => {
  const validation = validateInput(username.value);
  if (!validation.isValid) {
    Toast.error(validation.message);
    return;
  }

  isSubmitting.value = true;

  try {
    const response = await formStore.login({ username: username.value.trim() });

    if (!response || !response.data || response.data.length === 0) {
      Toast.error("User not found");
      return;
    }

    if (response.data.length === 1) {
      const domain = response.data[0]?.domain;
      if (domain) {
        Toast.success("Login successful");
        window.location.href = `https://${domain}`;
      } else {
        Toast.error("No domain available for this tenant");
      }
    } else {
      // Multiple tenants
      props.nextStep(response.data, username.value.trim());
    }
  } catch (err: any) {
    const msg =
      err?.response?.data?.message || "Something went wrong. Please try again.";
    Toast.error(msg);
  } finally {
    isSubmitting.value = false;
  }
};
</script>
