<template>
  <div
    class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <div
      class="bg-white/90 backdrop-blur-[100px] w-[538px] max-w-md rounded-2xl shadow-lg p-6 relative flex flex-col gap-6"
    >
      <button
        class="absolute top-2 right-2 p-1 hover:opacity-70 transition-opacity cursor-pointer"
        aria-label="Close"
        @click="handleClose"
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

      <div class="flex flex-col items-center gap-2">
        <img src="/assets/svgs/sociair-new-logo.svg" alt="Logo" class="w-28" />
        <h2 class="text-2xl font-bold text-gray-700">Enter Password</h2>
      </div>

      <div class="flex flex-col gap-4 w-full">
        <label for="password" class="text-gray-700 font-medium">
          Enter your password
        </label>
        <input
          id="password"
          v-model="passwordInput"
          type="password"
          placeholder="Password"
          class="w-full px-4 py-3 border border-blue-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          @keyup.enter="checkPassword"
        />
        <button
          class="w-full py-3 bg-blue-600 text-white text-lg rounded-full hover:bg-blue-700 transition-colors"
          @click="checkPassword"
        >
          Submit
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useCustomToast } from "@/composables/useCustomToast";
  import { ref } from "vue";

  const emit = defineEmits(["close"]);

  const { Toast } = useCustomToast();

  const passwordInput = ref("");
  const HARD_CODED_PASSWORD = "kazi@123";

  const handleClose = () => {
    window.dispatchEvent(new CustomEvent("adminAccessCancelled"));
    emit("close");
  };

  const checkPassword = () => {
    if (passwordInput.value === HARD_CODED_PASSWORD) {
      localStorage.setItem("adminAccess", "true");
      Toast.success("Logged in Successfully");

      window.dispatchEvent(new CustomEvent("adminAccessGranted"));

      emit("close");
    } else {
      Toast.error("Incorrect password. Please try again !!");
    }
  };
</script>
