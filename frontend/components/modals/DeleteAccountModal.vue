<template>
  <div>
    <div
      v-if="showDeleteModal && step === 'delete'"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div
        class="bg-white w-[640px] max-w-lg rounded-3xl shadow-lg p-6 relative flex flex-col gap-6"
      >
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

        <div class="flex flex-col gap-3">
          <img src="/assets/svgs/sociair-new-logo.svg" alt="Logo" class="w-28" />
          <h2 class="text-xl font-semibold text-[#154687]">Delete Account</h2>
          <p class="text-gray-500 text-sm">
            Please confirm your mobile number and give a reason for account
            deletion.
          </p>
        </div>

        <!-- Form -->
        <form class="flex flex-col gap-4 w-full" @submit.prevent="handleDelete">
          <!-- Mobile Number -->
          <div class="flex flex-col gap-2">
            <label class="text-gray-500 text-sm font-medium pl-4">
              Mobile Number <span class="text-red-500 font-bold">*</span>
            </label>
            <div class="bg-white border border-blue-100 rounded-full px-6 py-4">
              <input
                v-model="deleteForm.phone"
                required
                type="tel"
                placeholder="Enter your mobile number..."
                class="w-full bg-transparent outline-none text-gray-700 text-sm"
              />
            </div>
          </div>

          <!-- Remarks -->
          <div class="flex flex-col gap-2">
            <label class="text-gray-500 text-sm font-medium pl-4">
              Remarks (Why do you want to delete your account?)
              <span class="text-red-500 font-bold">*</span>
            </label>
            <textarea
              v-model="deleteForm.remarks"
              required
              placeholder="Enter your reason..."
              rows="4"
              class="w-full border border-blue-100 rounded-2xl px-6 py-4 bg-white outline-none text-gray-700 text-sm resize-none"
            />
          </div>

          <!-- Next -->
          <button
            type="submit"
            class="bg-[#2374E1] text-white rounded-full py-3 text-lg font-medium w-full mt-2 cursor-pointer"
            :disabled="isDeleting"
          >
            {{ isDeleting ? "Finding tenants..." : "Next" }}
          </button>
        </form>
      </div>
    </div>

    <!-- Tenant Selection Modal (Step 2) -->
    <div
      v-if="showDeleteModal && step === 'tenant'"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div
        class="bg-white w-[500px] max-w-md rounded-2xl shadow-lg p-6 relative flex flex-col gap-6"
      >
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

        <TenantsDeletionListModal
          :tenants="tenants"
          :selected-tenant="selectedTenant"
          @select="handleTenantSelect"
        />
      </div>
    </div>

    <div
      v-if="showDeleteModal && step === 'otp'"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div
        class="bg-white w-[450px] max-w-md rounded-2xl shadow-lg p-6 relative flex flex-col gap-6"
      >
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

        <h3 class="text-center text-2xl font-semibold text-[#154687]">
          Confirm Deletion
        </h3>
        <p class="text-md text-gray-500 text-center">
          Enter the OTP sent to your mobile number to confirm account deletion.
        </p>

        <!-- Mobile Number (readonly) -->
        <div class="flex flex-col gap-2">
          <label class="text-gray-500 text-sm font-medium pl-4"
            >Mobile Number</label
          >
          <input
            v-model="deleteForm.phone"
            type="text"
            class="bg-gray-100 border rounded-full px-6 py-4 text-[#154687] focus:outline-none"
            placeholder="Enter mobile number"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-gray-500 text-sm font-medium pl-4">OTP</label>
          <div class="bg-white border border-gray-300 rounded-full px-6 py-4">
            <input
              v-model="otp"
              required
              type="text"
              placeholder="Enter OTP"
              class="w-full bg-transparent outline-none text-[#154687] text-sm"
            />
          </div>

          <div v-if="!expired" class="text-center text-gray-700 text-sm ">
            Resend token in:
            <span class="font-medium">{{ formattedTime }}</span>
          </div>
          <div
            v-else
            class="text-center flex items-center justify-center gap-2"
          >
            <span class="text-red-500 font-medium">Token is expired !! </span>
            <button
              class="text-blue-600 underline font-medium"
              @click="resendToken"
            >
              Resend Token
            </button>
          </div>
        </div>

        <!-- Confirm Button -->
        <button
          class="bg-[#2374E1] text-white rounded-full py-3 text-lg font-medium w-full mt-2"
          :disabled="!otp"
          @click="confirmDelete"
        >
          Verify & Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useCustomToast } from "@/composables/useCustomToast";
  import { useFormStore } from "@/stores/forms";
  import { computed, onUnmounted, ref, watch } from "vue";
  import TenantsDeletionListModal from "./TenantsDeletionListModal.vue";

  const props = defineProps({
    showDeleteModal: { type: Boolean, default: false },
  });
  const emit = defineEmits(["close", "delete-success"]);

  const formStore = useFormStore();
  const { Toast } = useCustomToast();

  const step = ref<"delete" | "tenant" | "otp">("delete");

  const deleteForm = ref({ phone: "", remarks: "" });
  const tenants = ref<any[]>([]);
  const selectedTenant = ref<string | null>(null);
  const otp = ref("");
  const expired = ref(false);
  const timeLeft = ref(120);
  let timer: number | undefined;
  const isDeleting = ref(false);

  const handleDelete = async () => {
    isDeleting.value = true;
    try {
      const response = await formStore.login({
        username: deleteForm.value.phone,
        description: deleteForm.value.remarks,
      });

      if (!response?.data?.length) {
        Toast.error("User with this mobile number not found");
        return;
      }

      tenants.value = response.data;
      step.value = "tenant";
    } catch (err) {
      console.error(err);
      Toast.error("Invalid Request");
    } finally {
      isDeleting.value = false;
    }
  };

  const handleTenantSelect = async (tenantId: string) => {
    selectedTenant.value = tenantId;

    const payload = {
      mobile_number: deleteForm.value.phone,
      description: deleteForm.value.remarks,
      tenant_id: selectedTenant.value,
    };
    try {
      await formStore.deleteAccount(payload);
      Toast.success("OTP sent to your mobile number");
      step.value = "otp";
      resetTimer();
    } catch (err) {
      console.error(err);
      Toast.error("Failed to send OTP");
    }
  };

  const formattedTime = computed(() => {
    const minutes = Math.floor(timeLeft.value / 60);
    const seconds = timeLeft.value % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  });

  watch(
    () => props.showDeleteModal,
    (newVal) => {
      if (!newVal) {
        if (timer) clearInterval(timer);
      }
    }
  );

  function resetTimer() {
    if (timer) clearInterval(timer);
    timeLeft.value = 120;
    expired.value = false;
    timer = window.setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        expired.value = true;
        if (timer) clearInterval(timer);
      }
    }, 1000);
  }

  async function resendToken() {
    if (!deleteForm.value.phone) {
      Toast.error("Mobile number is missing");
      return;
    }

    if (!selectedTenant.value) {
      Toast.error("Tenant is missing");
      return;
    }

    try {
      await formStore.deleteAccount({
        mobile_number: deleteForm.value.phone,
        description: deleteForm.value.remarks,
        tenant_id: selectedTenant.value,
      });

      Toast.success("OTP resent to your mobile number");
      resetTimer();
    } catch (err) {
      console.error(err);
      Toast.error("Failed to resend OTP");
    }
  }

  const confirmDelete = async () => {
    if (!otp.value) return;

    try {
      const response = await formStore.verifyAndDeleteAccount({
        mobile_number: deleteForm.value.phone,
        otp: otp.value,
        tenant_id: selectedTenant.value || "",
      });

      if (response.success) {
        Toast.success(response.message);
        emit("delete-success");
        step.value = "delete";
        deleteForm.value = { phone: "", remarks: "" };
        otp.value = "";
        selectedTenant.value = null;
        tenants.value = [];
      } else {
        Toast.error(response.message || "OTP verification failed");
      }
    } catch (err: any) {
      console.error(err);
      Toast.error(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  onUnmounted(() => {
    if (timer) clearInterval(timer);
  });
</script>
