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
        ✕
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
          class="w-full border border-[#2374E1] rounded-full px-6 py-3 text-center tracking-widest text-lg"
        />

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
  import { useToast } from "@/composables/useToast";
  import { useFormStore } from "@/stores/forms";
  import { ref } from "vue";

  const props = defineProps({
    showOtpModal: Boolean,
    phone: String,
  });

  const emit = defineEmits(["close", "verified"]);

  const { Toast } = useToast();
  const formStore = useFormStore();

  const otp = ref("");
  const isSubmitting = ref(false);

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
      Toast.success("Registration successfull");
      emit("verified");
      emit("close");
    } catch (err) {
      console.error(err);
      Toast.error("Invalid OTP entered");
    } finally {
      isSubmitting.value = false;
    }
  };
</script>
