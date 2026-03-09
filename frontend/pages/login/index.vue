<template>
  <div class="min-h-screen bg-white flex items-center justify-center">
    <div class="w-[640px] max-w-lg flex flex-col gap-6 py-10">
      <!-- Header -->
      <div class="flex items-center justify-center flex-col gap-3">
        <img src="/assets/svgs/sociair-new-logo.svg" alt="Logo" class="w-80" />
        <p class="text-xl font-bold text-gray-700">
          <span
            class="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent"
          >
            Super App
          </span>
          For Your Businesses
        </p>
      </div>

      <!-- Body -->
      <div class="flex flex-col gap-4 w-full mt-10">
        <span class="text-2xl flex justify-center font-bold text-slate-700">
          Login Your Account
        </span>

        <form class="flex flex-col gap-4" @submit.prevent="handleLogin">
          <!-- Email -->
          <div class="flex flex-col gap-2">
            <label class="text-gray-500 text-sm font-medium"> Email </label>
            <div class="border border-blue-100 rounded-full px-6 py-4">
              <input
                v-model="demoForm.email"
                type="email"
                placeholder="Enter your email"
                class="w-full outline-none text-sm"
              />
            </div>
          </div>

          <!-- Button -->
          <button
            type="submit"
            class="bg-[#2374E1] text-white rounded-full py-3 text-lg font-medium w-full"
            :disabled="isSubmitting"
          >
          Login
          </button>

          <!-- OR -->
          <div class="flex items-center gap-2">
            <div class="flex-grow h-px bg-gray-300"></div>
            <span class="text-gray-400">OR</span>
            <div class="flex-grow h-px bg-gray-300"></div>
          </div>

          <!-- Google -->
          <div
            class="border border-[#2374E1] bg-[#F0F8FE] text-[#2374E1] rounded-full py-3 text-lg font-medium flex justify-center gap-2 items-center cursor-pointer"
          >
            <img src="/assets/svgs/google-logo.svg" class="w-6" />
            Sign Up using Google
          </div>
        </form>
      </div>

      <!-- Footer -->
      <div class="flex justify-center">
        <p class="text-sm text-gray-500">
          Dont have an account?
          <span
            class="text-[#2374E1] font-medium cursor-pointer"
            @click="$router.push('/register')"
          >
            Register
          </span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useFormStore } from "@/stores/forms";
import { storeToRefs } from "pinia";
import { useCustomToast } from "@/composables/useCustomToast";

const formStore = useFormStore();
const { demoForm } = storeToRefs(formStore);
const { Toast } = useCustomToast();

const isSubmitting = ref(false);

const validateForm = () => {
  if (!demoForm.value.name?.trim()) {
    Toast.error("Name is required");
    return false;
  }

  if (demoForm.value.name.trim().length < 2) {
    Toast.error("Name must be at least 2 characters");
    return false;
  }

  if (demoForm.value.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(demoForm.value.email.trim())) {
      Toast.error("Invalid email");
      return false;
    }
  }

  return true;
};

const handleLogin = async () => {
  if (!validateForm()) return;

  isSubmitting.value = true;

  try {
    await formStore.generateOtp(demoForm.value);
    Toast.success("OTP sent successfully");
    demoForm.value = { name: "", phone: "", email: "" };
  } catch {
    Toast.error("Registration failed");
  } finally {
    isSubmitting.value = false;
  }
};

definePageMeta({
  layout: "auth",
});
</script>
