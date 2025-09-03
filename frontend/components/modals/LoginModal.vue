<template>
  <div>
    <!-- Modal Overlay with blur -->
    <div
      v-if="showLoginModal"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <!-- Modal Box -->
      <div
        class="bg-white w-[538px] max-w-md rounded-3xl shadow-lg p-6 relative flex flex-col gap-6"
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
            Login to Your Account
          </h2>
          <form class="flex flex-col gap-4" @submit.prevent="handleLogin">
            <div class="flex flex-col gap-2">
              <label for="email" class="text-sm font-medium text-gray-600"
                >Enter login credentials</label
              >
              <input
                id="username"
                v-model="username"
                type="text"
                placeholder="Enter your username, email or number"
                class="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
            </div>

            <button
              type="submit"
              class="w-full py-3 bg-[#2374E1] text-white text-lg rounded-full cursor-pointer"
            >
              Login
            </button>
          </form>
        </div>

        <!-- Footer -->
        <div class="flex items-center gap-3 w-full">
          <div class="flex-grow h-px bg-gray-300" />
          <p class="text-sm text-gray-500">
            Don't have an account?
            <a
              class="text-[#2374E1] font-medium cursor-pointer"
              @click="$emit('show-register')"
              >Register Now</a
            >
          </p>
          <div class="flex-grow h-px bg-gray-300" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useToast } from '@/composables/useToast';
import { useFormStore } from '@/stores/forms';

const props = defineProps({
  showLoginModal: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close', 'show-register', 'show-tenant-list']);

const formStore = useFormStore();
const username = ref('');
const { Toast } = useToast();

const validateInput = (input) => {
  const trimmed = input.trim();
  
  if (!trimmed) {
    return { isValid: false, message: "Please enter your username, email or phone number" };
  }
  
  // Check if it's an email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(trimmed)) {
    return { isValid: true, type: 'email' };
  }
  
  // Check if it's a phone number (10+ digits, may contain +, spaces, dashes, parentheses)
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
  if (phoneRegex.test(trimmed)) {
    return { isValid: true, type: 'phone' };
  }
  
  // Check if it's a valid username (3+ chars, alphanumeric and underscore)
  const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
  if (usernameRegex.test(trimmed)) {
    return { isValid: true, type: 'username' };
  }
  
  return { isValid: false, message: "Please enter a valid username (3+ characters), email, or phone number" };
};

const handleLogin = async () => {
  // Validate input
  const validation = validateInput(username.value);
  if (!validation.isValid) {
    Toast.error(validation.message);
    return;
  }

  try {
    const response = await formStore.login({
      username: username.value.trim(),
    });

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
      emit('close');
    } else if (response.data.length > 1) {
      // Handle multiple tenants if needed
      emit('show-tenant-list', response.data);
    }
  } catch (err: any) {
    if (err.response && err.response.data) {
      const apiMessage = err.response.data.message || "Login failed";
      Toast.error(apiMessage);
    } else {
      Toast.error("Something went wrong. Please try again.");
    }
    emit('close');
  }
};
</script>

<style scoped>

</style>