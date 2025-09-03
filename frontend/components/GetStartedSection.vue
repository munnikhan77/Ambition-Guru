<template>
  <div class="px-4 sm:px-10 md:px-20 py-10 md:py-20">
    <div
      class="relative grid items-center max-w-[1200px] mx-auto gap-6 rounded-[30px] border border-[#FBEADD] bg-[#FEF8F3] p-6 sm:p-10 md:p-12"
      :class="{
        'grid-cols-1 text-center': true, // Mobile (stacked)
        'sm:grid-cols-[70%_30%] sm:text-left': true, // Tablet
        'md:grid-cols-[80%_20%]': true, // Desktop
      }"
    >
      <!-- Top-left image (hide on small, show on medium up) -->
      <img
        src="/assets/img/GetReadyDecorUp.png"
        alt="Corner Decoration"
        class="hidden md:block w-[200px] h-[120px] absolute top-0 left-0 rounded-l-[30px] z-0 object-cover"
      />

      <!-- Bottom-right image (hide on small, show on medium up) -->
      <img
        src="/assets/img/GetReadyDecorDown.png"
        alt="Corner Decoration"
        class="hidden md:block w-[220px] absolute bottom-0 right-0 rounded-r-[30px] object-cover z-0"
      />

      <!-- Text -->
      <CallToActionText
        title="Ready To Get"
        highlight="Started?"
        description="Let’s be your companion along the way. Try our services, it's absolutely free."
        descriptionClass="mt-3 text-[#73849B]"
        wrapper-class="px-2 sm:px-4 py-2 sm:py-4"
      />

      <!-- Button -->
      <div class="z-10 flex justify-center sm:justify-end">
        <UiButton to="" label="Book a free trial" class="cursor-pointer" @click="openRegisterModal" />
      </div>
    </div>
  </div>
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

  <TenantListModal
    v-if="tenantList.length > 1"
    :tenants="tenantList"
    @close="tenantList = []"
  />

  <SuccessfulModal
    v-if="showSuccessModal"
    :status-title="'Registration Successful'"
    :status-message="'Thank you for registering! Our team will reach out to you shortly. We appreciate your patience.'"
    @close="closeSuccessModal"
  />
</template>

<script setup lang="ts">
import CallToActionText from "./CallToActionText.vue";
import TenantListModal from "~/components/modals/TenantListModal.vue";
import LoginModal from "~/components/modals/LoginModal.vue";
import RegisterModal from "~/components/modals/RegisterModal.vue";
import SuccessfulModal from "~/components/modals/SuccessfulModal.vue";
import type { LoginDataItem } from "@/interfaces/loginInterface";

const showLoginModal = ref(false);
const showRegisterModal = ref(false);
const showSuccessModal = ref(false);
const tenantList = ref<LoginDataItem[]>([]);

const closeLoginModal = () => {
  showLoginModal.value = false;
};

const openRegisterModal = () => {
  showRegisterModal.value = true;
};

const closeRegisterModal = () => {
  showRegisterModal.value = false;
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
  closeLoginModal();
};

const handleRegisterSuccess = () => {
  showRegisterModal.value = false;
  showSuccessModal.value = true;
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
};
</script>
