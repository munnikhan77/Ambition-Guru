<template>
  <div
    v-if="showOtpModal"
    class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <div
      class="bg-white w-[480px] rounded-3xl shadow-lg p-6 relative flex flex-col gap-6"
    >
      <button
        class="absolute top-1 right-1 p-1 hover:opacity-70 transition-opacity cursor-pointer"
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

      <h2 class="text-xl font-semibold text-[#154687] text-center">
        Verify Your Mobile Number
      </h2>

      <p class="text-sm text-gray-500 text-center">
        We have sent a 6-digit OTP code to <br /><span class="font-medium">{{
          phone
        }}</span>
      </p>

      <div class="flex flex-col gap-4">
        <input
          v-model="otp"
          type="text"
          maxlength="6"
          placeholder="Enter OTP"
          class="w-full border border-blue-100 rounded-full px-6 py-3 text-center tracking-widest text-lg focus:outline-none"
        />

        <div class="text-center">
          <p v-if="!isExpired" class="text-sm text-gray-500">
            Resend Token in: {{ formattedTime }}
          </p>
          <div v-else class="flex flex-col gap-2">
            <p class="text-sm text-red-500">Token is expired !!</p>
            <button
              class="text-[#2374E1] text-sm underline cursor-pointer hover:opacity-70"
              @click="handleResendToken"
            >
              Resend Token
            </button>
          </div>
        </div>

        <button
          :disabled="isSubmitting"
          class="bg-[#2374E1] text-white rounded-full py-3 text-lg font-medium w-full mt-2 cursor-pointer"
          @click="handleVerify"
        >
          {{ isSubmitting ? "Verifying..." : "Verify OTP" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useCustomToast } from "@/composables/useCustomToast";
  import { useFormStore } from "@/stores/forms";
  import { computed, onMounted, onUnmounted,ref } from "vue";

  const timeLeft = ref(120);
  const timerInterval = ref<ReturnType<typeof setInterval> | null>(null);
  const isExpired = ref(false);
  const emit = defineEmits(["close", "verified"]);

  const { Toast } = useCustomToast();
  const formStore = useFormStore();

  const otp = ref("");
  const isSubmitting = ref(false);

  const props = defineProps({
    showOtpModal: Boolean,
    phone: String,
    userName: String,
    userEmail: String,
  });

  const formattedTime = computed(() => {
    const minutes = Math.floor(timeLeft.value / 60);
    const seconds = timeLeft.value % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  });

  const startTimer = () => {
    isExpired.value = false;
    timeLeft.value = 120;

    timerInterval.value = setInterval(() => {
      timeLeft.value--;
      if (timeLeft.value <= 0) {
        clearInterval(timerInterval.value!);
        isExpired.value = true;
      }
    }, 1000);
  };

  const handleVerify = async () => {
    if (!otp.value) {
      Toast.error("Please enter OTP");
      return;
    }

    isSubmitting.value = true;
    try {
      await formStore.verifyOtp({
        mobile_number: props.phone!,
        otp: otp.value,
      });
      emit("verified");
    } catch (err) {
      console.error(err);
      Toast.error("Invalid or Expired OTP entered");
    } finally {
      isSubmitting.value = false;
    }
  };

  const handleResendToken = async () => {
    try {
      await formStore.generateOtp({
        name: props.userName!,
        phone: props.phone!,
        email: props.userEmail || "",
      });

      Toast.success(`New OTP sent to ${props.phone}`);
      startTimer();
    } catch (err) {
      console.error(err);
      Toast.error("Failed to resend OTP");
    }
  };

  onMounted(() => {
    startTimer();
  });

  onUnmounted(() => {
    if (timerInterval.value) {
      clearInterval(timerInterval.value);
    }
  });
</script>
