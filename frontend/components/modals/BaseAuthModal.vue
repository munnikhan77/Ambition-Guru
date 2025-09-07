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
        @show-success="handleRegisterSuccess"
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
  import SuccessfulModal from "~/components/modals/SuccessfulModal.vue";
  import type { LoginDataItem } from "@/interfaces/loginInterface";
  
  // Props
  const props = defineProps({
    visible: { type: Boolean, default: false },
    initialModal: { type: String, default: "login" }, // "login" | "register"
  });
  
  const emit = defineEmits(["close"]);
  
  // State
  const showLoginModal = ref(false);
  const showRegisterModal = ref(false);
  const showSuccessModal = ref(false);
  const tenantList = ref<LoginDataItem[]>([]);
  
  // Watch when modal becomes visible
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
      } else {
        resetModals();
      }
    }
  );
  
  const resetModals = () => {
    showLoginModal.value = false;
    showRegisterModal.value = false;
    showSuccessModal.value = false;
    tenantList.value = [];
  };
  
  // Modal methods
  const closeLoginModal = () => {
    showLoginModal.value = false;
    emit("close");
  };
  
  const closeRegisterModal = () => {
    showRegisterModal.value = false;
    emit("close");
  };
  
  const showLoginInstead = () => {
    showRegisterModal.value = false;
    showLoginModal.value = true;
  };
  
  const showRegisterInstead = () => {
    showLoginModal.value = false;
    showRegisterModal.value = true;
  };
  
  const handleTenantList = (tenants: LoginDataItem[]) => {
    tenantList.value = tenants;
    showLoginModal.value = false;
  };
  
  const handleRegisterSuccess = () => {
    showRegisterModal.value = false;
    showSuccessModal.value = true;
  };
  
  const closeSuccessModal = () => {
    showSuccessModal.value = false;
    emit("close");
  };
  
  const closeTenantListModal = () => {
    tenantList.value = [];
    emit("close");
  };
  </script>