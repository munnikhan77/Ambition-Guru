<template>
  <div class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
    <div class="w-full max-w-md flex flex-col items-center">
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

      <div class="w-full flex flex-col items-center">
        <h2 class="text-[22px] font-bold text-[#475569] mb-8">
          Registration Form
        </h2>

        <form
          class="w-full flex flex-col gap-5"
          @submit.prevent="handleRegistration"
        >
          <div class="flex flex-col gap-1.5">
            <label class="text-[#64748B] text-[13px] font-medium ml-1"
              >Name</label
            >
            <input
              v-model="registrationForm.name"
              type="text"
              placeholder="eg. Ram Thapa"
              class="w-full border border-[#E2E8F0] rounded-full px-5 py-4.5 text-sm outline-none focus:border-blue-400 placeholder:text-gray-300 transition-colors"
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-[#64748B] text-[13px] font-medium ml-1"
              >Email Address</label
            >
            <input
              v-model="registrationForm.email"
              type="email"
              placeholder="eg. someone@email.com"
              class="w-full border border-[#E2E8F0] rounded-full px-5 py-4.5 text-sm outline-none focus:border-blue-400 placeholder:text-gray-300 transition-colors"
            />
          </div>

          <button
            type="submit"
            class="cursor-pointer mt-2 bg-[#2563EB] hover:bg-blue-700 text-white rounded-full py-4.5 text-[15px] font-semibold w-full transition-all shadow-sm"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? "Registering..." : "Register" }}
          </button>

          <div class="flex items-center my-2">
            <div class="flex-grow border-t border-dashed border-gray-300"></div>
            <span class="px-3 text-[12px] font-bold text-gray-400">OR</span>
            <div class="flex-grow border-t border-dashed border-gray-300"></div>
          </div>

          <!-- <button type="button"
            class="cursor-pointer border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] rounded-full py-4.5 text-[15px] font-bold flex justify-center gap-3 items-center hover:bg-blue-100 transition-colors"
            @click="handleGoogleSignup">
            <img src="/assets/svgs/google-logo.svg" class="w-5 h-5" alt="G" />
            Sign Up using Google
          </button> -->
        </form>

        <div class="mt-6 text-center">
          <p class="text-[13px] text-[#64748B] font-medium">
            Already have an account?
            <button
              class="text-[#3B82F6] font-bold hover:underline ml-0.5 cursor-pointer"
              @click="$router.push('/login')"
            >
              Login
            </button>
          </p>
        </div>
      </div>

      <footer class="mt-20 text-[11px] text-gray-400">
        Copyright © Sociair {{ new Date().getFullYear() }}.
      </footer>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import { useRegistrationStore } from "~/stores/registration";
import { storeToRefs } from "pinia";
import { useCustomToast } from "@/composables/useCustomToast";
import { useStepperStore } from "~/stores/stepperStore";

const registrationStore = useRegistrationStore();
const { registrationForm } = storeToRefs(registrationStore);
const { Toast } = useCustomToast();

const isSubmitting = ref(false);
const stepperStore = useStepperStore();

const validateForm = () => {
  if (!registrationForm.value.name?.trim()) {
    Toast.error("Name is required");
    return false;
  }

  if (registrationForm.value.name.trim().length < 2) {
    Toast.error("Name must be at least 2 characters");
    return false;
  }

  if (registrationForm.value.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(registrationForm.value.email.trim())) {
      Toast.error("Invalid email");
      return false;
    }
  }

  return true;
};

const handleRegistration = async () => {
  if (!validateForm()) return;

  isSubmitting.value = true;

  try {
    await registrationStore.generateOtp(registrationForm.value);
    Toast.success("OTP sent successfully");
  } catch {
    Toast.error("Registration failed");
  } finally {
    isSubmitting.value = false;
    stepperStore.currentStep = 1;
  }
};

// const handleGoogleSignup = () => {
//   google.accounts.id.initialize({
//     client_id: import.meta.env.GOOGLE_OAUTH_CLIENT_ID,
//     callback: handleGoogleResponse
//   });

//   // Show the Google popup
//   google.accounts.id.prompt();
// };

// This function is called after user signs in with Google
// const handleGoogleResponse = async (response: any) => {
//   try {
//     isSubmitting.value = true;

//     // Decode the JWT token to get user info
//     const base64Url = response.credential.split('.')[1];
//     const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//     const user = JSON.parse(decodeURIComponent(escape(window.atob(base64))));

//     const name = user.name;
//     const email = user.email;

//     // Send to your existing registration API
//     const res = await fetch("/api/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, email })
//     });

//     const data = await res.json();

//     if (data.success) {
//       alert("Registered successfully!");
//       // Optionally, redirect user
//     } else {
//       alert("Registration failed: " + data.message);
//     }

//   } catch (error) {
//     console.error(error);
//     alert("Google signup failed");
//   } finally {
//     isSubmitting.value = false;
//   }
// };

onMounted(() => {
  registrationStore.restoreFromLocal();
});

watch(
  [() => registrationForm.value.name, () => registrationForm.value.email],
  () => {
    registrationStore.saveToLocal();
  },
);
</script>
