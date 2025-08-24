<template>
    <!-- OTP Modal -->
    <div
      v-if="showOtpModal"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <!-- Modal Box -->
      <div
        class="bg-white w-[440px] max-w-md rounded-2xl shadow-lg p-6 relative flex flex-col gap-6"
      >
        <!-- Close Button -->
        <button
          class="absolute top-3 right-3 p-1 hover:opacity-70 transition-opacity cursor-pointer"
          aria-label="Close"
          @click="closeOtpModal"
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
  
        <!-- Body Content -->
        <div class="flex flex-col items-center gap-6">
          <!-- Illustration -->
          <div class="relative w-[160px] h-[140px]">
            <img
              src="/page/9684acb9-.../images/3036_5103.svg"
              alt="Illustration"
              class="w-full h-full object-contain"
            />
          </div>
  
          <!-- Text -->
          <div class="text-center space-y-2">
            <h1 class="text-2xl font-semibold text-[#154687]">Enter OTP Code</h1>
            <p class="text-gray-600 text-base">
              We have sent you a 6-digit OTP code to<br />
              <span class="font-medium">+977 9841234876</span>
            </p>
          </div>
  
          <!-- OTP Inputs -->
          <div class="flex justify-center gap-3">
            <input
              v-for="(digit, index) in otp"
              :key="index"
              v-model="otp[index]"
              maxlength="1"
              class="w-[55px] h-[58px] border border-[#deeafb] rounded-xl text-center text-lg text-[#154687] focus:outline-none focus:ring-2 focus:ring-blue-500"
              @input="handleInput($event, index)"
              @keydown.backspace="handleBackspace($event, index)"
            />
          </div>
  
          <!-- Resend -->
          <div class="flex flex-wrap justify-center gap-1 text-sm">
            <span class="text-gray-500">Didn’t receive the code?</span>
            <button
            class="text-[#5c6a7c] font-medium hover:underline"
            @click="resendOtp"
            >
              Resend in {{ timer }}
            </button>
          </div>
  
          <!-- Verify Button -->
          <button
          class="w-full py-3 rounded-full text-white text-lg font-medium transition-colors"
          :class="otpComplete ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 opacity-30 cursor-not-allowed'"
          :disabled="!otpComplete"
          @click="verifyOtp"
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from "vue"
  
  // state
  const showOtpModal = ref(true) // modal visible by default
  const otp = ref(["", "", "", "", "", ""])
  const timer = ref("01:42")
  
  // computed
  const otpComplete = computed(() => otp.value.every(digit => digit !== ""))
  
  // methods
  const closeOtpModal = () => {
    showOtpModal.value = false
  }
  
  const verifyOtp = () => {
    if (otpComplete.value) {
      const enteredOtp = otp.value.join("")
      console.log("Entered OTP:", enteredOtp)
      closeOtpModal()
    }
  }
  
  const resendOtp = () => {
    console.log("Resend OTP triggered")
    timer.value = "01:59"
  }
  
  // auto focus handling
  const handleInput = (event, index) => {
    if (event.target.value && index < otp.value.length - 1) {
      event.target.nextElementSibling.focus()
    }
  }
  
  const handleBackspace = (event, index) => {
    if (!otp.value[index] && index > 0) {
      event.target.previousElementSibling.focus()
    }
  }
  </script>
  