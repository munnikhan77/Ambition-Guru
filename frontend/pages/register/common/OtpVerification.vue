<template>
  <div class="fixed inset-0 bg-white flex items-center justify-center z-50 p-4">
    <div class="w-full max-w-md flex flex-col items-center">
      <div class="flex flex-col items-center mb-8">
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

      <div class="w-full flex flex-col items-center">
        <h2 class="text-[22px] font-bold text-[#475569] mb-4">
          Enter OTP Code
        </h2>

        <p
          class="text-[#94A3B8] text-[13px] leading-relaxed text-center max-w-[320px] mb-8"
        >
          We have sent you a 6-digit OTP code to your email address
          <span class="font-semibold text-gray-500">"{{ maskedEmail }}"</span>.
          Enter the code below to continue.
        </p>

        <form
          class="w-full flex flex-col items-center gap-6"
          @submit.prevent="handleVerifyOtp"
        >
          <div class="flex gap-2.5 justify-center">
            <input
              v-for="(digit, index) in otpDigits"
              :key="index"
              :ref="(el) => (otpInputs[index] = el)"
              v-model="otpDigits[index]"
              type="text"
              placeholder="-"
              inputmode="numeric"
              maxlength="1"
              class="w-14 h-14 text-center border border-[#E2E8F0] rounded-[14px] text-lg font-medium outline-none focus:border-blue-400 placeholder:text-gray-300 transition-colors"
              @input="handleOtpInput($event, index)"
              @keydown="handleKeyDown($event, index)"
              @paste="handlePaste"
            />
          </div>

          <div class="text-[13px] font-medium">
            <span class="text-[#94A3B8]">Didn't receive the code? </span>
            <button
              v-if="resendCooldown <= 0"
              type="button"
              @click="handleResendOtp"
              class="text-[#3B82F6] font-bold hover:underline"
            >
              Resend Code
            </button>
            <span v-else class="text-[#475569] font-bold">
              Resend in {{ formatTime(resendCooldown) }}
            </span>
          </div>

          <button
            type="submit"
            class="w-full mt-4 rounded-full py-3.5 text-[15px] font-semibold transition-all shadow-sm"
            :class="
              isOtpComplete
                ? 'bg-[#2563EB] text-white hover:bg-blue-700'
                : 'bg-[#DBEAFE] text-[#BFDBFE] cursor-not-allowed'
            "
            :disabled="isSubmitting || !isOtpComplete"
          >
            {{ isSubmitting ? "Verifying..." : "Verify" }}
          </button>
        </form>
      </div>

      <footer class="mt-32 text-[11px] text-gray-400">
        Copyright © Sociair 2024.
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCustomToast } from "@/composables/useCustomToast";
import { useRegistrationStore } from "@/stores/registration";
import { useStepperStore } from "~/stores/stepperStore";
import { ref, computed, onMounted } from "vue";
import { storeToRefs } from "pinia";

const registrationStore = useRegistrationStore();
const stepperStore = useStepperStore();
const { registrationForm } = storeToRefs(registrationStore);
const { Toast } = useCustomToast();

const isSubmitting = ref(false);
const otpDigits = ref<string[]>(["", "", "", "", "", ""]);
const otpInputs = ref<(HTMLInputElement | null)[]>([]);
const resendCooldown = ref(0);

// Mask email for display
const maskedEmail = computed(() => {
  const email = registrationForm.value.email || "";
  if (!email) return "";

  const [username, domain] = email.split("@");
  if (username.length <= 2) return email;

  const maskedUsername =
    username[0] +
    "*".repeat(username.length - 2) +
    username[username.length - 1];
  return `${maskedUsername}@${domain}`;
});

// Check if all OTP digits are filled
const isOtpComplete = computed(() => {
  return otpDigits.value.every((digit) => digit.trim() !== "");
});

// Get complete OTP string
const otpCode = computed(() => {
  return otpDigits.value.join("");
});

// Handle input in OTP boxes
const handleOtpInput = (event: Event, index: number) => {
  const input = event.target as HTMLInputElement;
  const value = input.value;

  // Only allow numbers
  if (!/^\d*$/.test(value)) {
    otpDigits.value[index] = "";
    return;
  }

  otpDigits.value[index] = value;

  // Auto-advance to next input
  if (value && index < 5) {
    otpInputs.value[index + 1]?.focus();
  }
};

// Handle backspace and arrow keys
const handleKeyDown = (event: KeyboardEvent, index: number) => {
  if (event.key === "Backspace" && !otpDigits.value[index] && index > 0) {
    otpInputs.value[index - 1]?.focus();
  } else if (event.key === "ArrowLeft" && index > 0) {
    otpInputs.value[index - 1]?.focus();
  } else if (event.key === "ArrowRight" && index < 5) {
    otpInputs.value[index + 1]?.focus();
  }
};

// Handle paste event
const handlePaste = (event: ClipboardEvent) => {
  event.preventDefault();
  const pastedData = event.clipboardData?.getData("text") || "";
  const digits = pastedData.replace(/\D/g, "").slice(0, 6).split("");

  digits.forEach((digit, index) => {
    if (index < 6) {
      otpDigits.value[index] = digit;
    }
  });

  // Focus the next empty input or the last one
  const nextEmptyIndex = otpDigits.value.findIndex((d) => !d);
  if (nextEmptyIndex !== -1) {
    otpInputs.value[nextEmptyIndex]?.focus();
  } else {
    otpInputs.value[5]?.focus();
  }
};

// Verify OTP
const handleVerifyOtp = async () => {
  if (!isOtpComplete.value) {
    Toast.error("Please enter the complete OTP code");
    return;
  }

  isSubmitting.value = true;

  try {
    const response = await registrationStore.verifyOtp({
      email: registrationForm.value.email,
      otp: otpCode.value,
    });

    if (response.message === "Success") {
      Toast.success("OTP verified successfully");
      stepperStore.setCurrentStep(2);
    } else {
      Toast.error(response.message || "Invalid OTP");
    }
  } catch (error: any) {
    Toast.error(error?.message || "OTP verification failed");

    otpDigits.value = ["", "", "", "", "", ""];
    otpInputs.value[0]?.focus();
  } finally {
    isSubmitting.value = false;
  }
};

// Resend OTP
const handleResendOtp = async () => {
  if (resendCooldown.value > 0) return;

  try {
    await registrationStore.generateOtp(registrationForm.value);
    Toast.success("OTP code has been resent to your email");

    // Start cooldown
    resendCooldown.value = 60;
    const interval = setInterval(() => {
      resendCooldown.value--;
      if (resendCooldown.value <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  } catch (error) {
    console.error(error);
    Toast.error("Failed to resend OTP. Please try again.");
  }
};

// Auto-focus first input on mount
onMounted(() => {
  otpInputs.value[0]?.focus();
});
</script>
