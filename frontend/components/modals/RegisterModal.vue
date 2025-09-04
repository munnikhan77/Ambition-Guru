<template>
  <div>
    <!-- Register Modal -->
    <div
      v-if="showRegisterModal"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <!-- Modal Box -->
      <div
        class="bg-white w-[640px] max-w-lg rounded-3xl shadow-lg p-6 relative flex flex-col gap-6"
      >
        <!-- Close Button -->
        <button
          class="absolute top-1 right-1 p-1 hover:opacity-70 transition-opacity cursor-pointer"
          aria-label="Close"
          @click="$emit('close')"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="#154687"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <!-- Header -->
        <div class="flex flex-col gap-3">
          <img src="/assets/svgs/sociair-logo.svg" alt="Logo" class="w-28" />
          <p class="text-lg font-semibold text-gray-700">
            <span
              class="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent"
            >
              Super App
            </span>
            For Your Businesses
          </p>
        </div>

        <!-- Body -->
        <div class="flex flex-col gap-4 w-full">
          <h2 class="text-xl font-semibold text-[#154687]">
            Register Your Account
          </h2>
          <form class="flex flex-col gap-4" @submit.prevent="handleSignup">
            <div class="flex flex-col gap-2">
              <label
                for="organization"
                class="text-gray-500 text-sm font-medium"
              >
                Name <span class="text-red-500 font-bold">*</span>
              </label>
              <div
                class="bg-white border border-blue-100 rounded-full px-6 py-4"
              >
                <input
                  v-model="demoForm.name"
                  type="text"
                  placeholder="Enter your name"
                  class="w-full bg-transparent outline-none text-gray-700 text-sm"
                />
              </div>
            </div>
            <div class="flex flex-col md:flex-row gap-4">
              <div class="flex flex-col gap-2 flex-1">
                <label for="mobile" class="text-gray-500 text-sm font-medium">
                  Mobile Number <span class="text-red-500 font-bold">*</span>
                </label>
                <div
                  class="bg-white border border-blue-100 rounded-full px-6 py-4"
                >
                  <input
                    v-model="demoForm.phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    class="w-full bg-transparent outline-none text-gray-700 text-sm"
                  />
                </div>
              </div>
              <div class="flex flex-col gap-2 flex-1">
                <label for="email" class="text-gray-500 text-sm font-medium">
                  Email Address
                </label>
                <div
                  class="bg-white border border-blue-100 rounded-full px-6 py-4"
                >
                  <input
                    v-model="demoForm.email"
                    type="email"
                    placeholder="Enter your email address"
                    class="w-full bg-transparent outline-none text-gray-700 text-sm"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              class="bg-[#2374E1] text-white rounded-full py-3 text-lg font-medium w-full mt-2 cursor-pointer"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? "Registering..." : "Register" }}
            </button>
          </form>
        </div>

        <!-- Footer -->
        <div class="flex items-center gap-3 w-full">
          <div class="flex-grow h-px bg-gray-300" />
          <p class="text-sm text-gray-500">
            Already have an account?
            <a
              class="text-[#2374E1] font-medium cursor-pointer"
              @click="$emit('show-login')"
            >
              Login
            </a>
          </p>
          <div class="flex-grow h-px bg-gray-300" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useToast } from "@/composables/useToast";
  import { useFormStore } from "@/stores/forms";
  import { ref } from "vue";
  import { storeToRefs } from 'pinia';

  defineProps({
    showRegisterModal: {
      type: Boolean,
      default: false,
    },
  });

  const emit = defineEmits<{
    close: [];
    "show-login": [];
    "show-success": [];
    "show-otp": [phone: string, name: string, email: string];
  }>();
  const formStore = useFormStore();
  const { demoForm } = storeToRefs(formStore);
  const { Toast } = useToast();
  const isSubmitting = ref(false);

  const validateForm = () => {
    // Validate name
    if (!demoForm.value.name || !demoForm.value.name.trim()) {
      Toast.error("Name is required");
      return false;
    }

    if (demoForm.value.name.trim().length < 2) {
      Toast.error("Name must be at least 2 characters long");
      return false;
    }

    // Validate phone number
    if (!demoForm.value.phone || !demoForm.value.phone.trim()) {
      Toast.error("Mobile number is required");
      return false;
    }

    const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(demoForm.value.phone.trim())) {
      Toast.error("Please enter a valid mobile number");
      return false;
    }

    // Validate email (only if provided)
    if (demoForm.value.email && demoForm.value.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(demoForm.value.email.trim())) {
        Toast.error("Please enter a valid email address");
        return false;
      }
    }

    return true;
  };

  const handleSignup = async () => {
    if (!validateForm()) {
      return;
    }

    demoForm.value.name = demoForm.value.name.trim();
    demoForm.value.phone = demoForm.value.phone.trim();
    if (demoForm.value.email) {
      demoForm.value.email = demoForm.value.email.trim();
    }

    isSubmitting.value = true;
    try {
      await formStore.generateOtp(demoForm.value);

      const userData = {
        name: demoForm.value.name,
        phone: demoForm.value.phone,
        email: demoForm.value.email,
      };

      demoForm.value = { name: "", phone: "", email: "" };
      Toast.success(`OTP code has been sent to ${userData.phone}`);

      emit("show-otp", userData.phone, userData.name, userData.email);
      // emit("show-success");
      emit("close");
    } catch (err) {
      console.error(err);
      Toast.error("Registration Failed");
    } finally {
      isSubmitting.value = false;
    }
  };
</script>
