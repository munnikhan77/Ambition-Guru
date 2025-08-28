<template>
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="closeModal"
    >
      <div
        class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md sm:max-w-lg flex flex-col gap-6"
        tabindex="0"
        @keydown.esc="closeModal"
      >
        <!-- Header with close button -->
        <header class="flex justify-end">
          <button
            class="p-1 hover:opacity-70 transition-opacity cursor-pointer"
            aria-label="Close"
            @click="closeModal"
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
        </header>
  
        <!-- Body -->
        <div class="flex flex-col items-center gap-3 text-center">
          <div class="w-36 h-36 flex justify-center items-center">
            <img src="/assets/registration-successful.svg" alt="Registration Successful" />
          </div>
          <h1 class="text-[#154687] text-3xl font-semibold">
            {{ statusTitle }}
          </h1>
          <p class="text-slate-500 max-w-sm">
            {{ statusMessage }}
          </p>
        </div>
  
        <!-- OK button -->
        <div class="flex justify-center mt-4">
          <button
          class="rounded-[8px] text-[20px] bg-[#2374E1] text-white font-medium px-6 py-4 hover:bg-[#1d67c7] transition cursor-pointer w-[392px] h-[54px] flex justify-center items-center"
          @click="closeModal"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from "vue"
  
  // emit event to parent
  const emit = defineEmits(["close"])
  
  // computed values
  const statusTitle = computed(() => "Registration Successful")
  const statusMessage = computed(
    () =>
      "Thank you for registering! Our team will reach out to you shortly. We appreciate your patience."
  )
  
  // close modal
  const closeModal = () => {
    emit("close")
  }
  </script>
  