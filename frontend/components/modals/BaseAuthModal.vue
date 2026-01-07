<template>
  <div v-if="visible" class="fixed inset-0 z-50 overflow-y-auto">

    <!-- Login Modal -->
    <LoginModal
      v-if="showLoginModal"
      :show-login-modal="showLoginModal"
      @close="closeLoginModal"
      @show-register="showRegisterInstead"
      @show-tenant-list="handleTenantList"
    />

    <!-- Register Modal -->
    <RegisterModal
      v-if="showRegisterModal"
      :show-register-modal="showRegisterModal"
      @close="closeRegisterModal"
      @show-login="showLoginInstead"
      @show-otp="openOtpModal"
    />

    <!-- OTP Verification Modal -->
    <OtpVerifyModal
      v-if="showOtpModal"
      :show-otp-modal="showOtpModal"
      :phone="otpPhone"
      :user-name="otpUserName"
      :user-email="otpUserEmail"
      @close="closeOtpModal"
      @verified="handleOtpVerified"
    />

    <!-- Tenant List Modal -->
    <TenantListModal
      v-if="tenantList.length > 1"
      :tenants="tenantList"
      @close="closeTenantListModal"
    />

    <!-- Success Modal -->
    <SuccessfulModal
      v-if="showSuccessModal"
      :status-title="'Registration Successful'"
      :status-message="'Thank you for registering! Our team will reach out to you shortly. We appreciate your patience.'"
      @close="closeSuccessModal"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import TenantListModal from "~/components/modals/TenantListModal.vue";
import LoginModal from "~/components/modals/LoginModal.vue";
import RegisterModal from "~/components/modals/RegisterModal.vue";
import OtpVerifyModal from "~/components/modals/OtpVerifyModal.vue";
import SuccessfulModal from "~/components/modals/SuccessfulModal.vue";
import type { LoginDataItem } from "@/interfaces/loginInterface";

const props = defineProps({
  visible: { type: Boolean, default: false },
  initialModal: { type: String, default: "login" }, // "login" | "register"
});

const emit = defineEmits(["close"]);

const showLoginModal = ref(false);
const showRegisterModal = ref(false);
const showOtpModal = ref(false);
const showSuccessModal = ref(false);

const tenantList = ref<LoginDataItem[]>([]);

const otpPhone = ref("");
const otpUserName = ref("");
const otpUserEmail = ref("");

watch(
  () => props.visible,
  (val) => {
    if (val) {
      if (props.initialModal === "register") {
        showRegisterModal.value = true;
        showLoginModal.value = false;
      } else {
        showLoginModal.value = true;
        showRegisterModal.value = false;
      }
      resetSecondaryModals();
    } else {
      resetAllModals();
    }
  }
);

const resetAllModals = () => {
  showLoginModal.value = false;
  showRegisterModal.value = false;
  showOtpModal.value = false;
  showSuccessModal.value = false;
  tenantList.value = [];
  otpPhone.value = "";
  otpUserName.value = "";
  otpUserEmail.value = "";
};

const resetSecondaryModals = () => {
  showOtpModal.value = false;
  showSuccessModal.value = false;
  tenantList.value = [];
  otpPhone.value = "";
  otpUserName.value = "";
  otpUserEmail.value = "";
};

// Modal control methods
const closeLoginModal = () => {
  showLoginModal.value = false;
  emit("close");
};

const closeRegisterModal = () => {
  showRegisterModal.value = false;
  emit("close");
};

const closeOtpModal = () => {
  showOtpModal.value = false;
  emit("close");
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
  emit("close");
};

const closeTenantListModal = () => {
  tenantList.value = [];
  emit("close");
};

const showLoginInstead = () => {
  showRegisterModal.value = false;
  showLoginModal.value = true;
  resetSecondaryModals();
};

const showRegisterInstead = () => {
  showLoginModal.value = false;
  showRegisterModal.value = true;
  resetSecondaryModals();
};

const openOtpModal = (phone: string, name: string, email: string) => {
  showRegisterModal.value = false;
  otpPhone.value = phone;
  otpUserName.value = name || "";
  otpUserEmail.value = email || "";
  showOtpModal.value = true;
};

const handleOtpVerified = () => {
  showOtpModal.value = false;
  showSuccessModal.value = true;
};

const handleTenantList = (tenants: LoginDataItem[]) => {
  tenantList.value = tenants;
  showLoginModal.value = false;
};
</script>

<style scoped>
.fixed.inset-0 {
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>