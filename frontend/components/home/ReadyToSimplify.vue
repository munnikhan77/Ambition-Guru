<template>
  <div class="px-4 md:px-8 lg:px-30 py-12 md:py-20 relative overflow-hidden">
    <div
      class="max-w-[1000px] w-full mx-auto relative min-h-[14rem] lg:min-h-[18rem] flex items-center justify-center bg-cover bg-center bg-no-repeat rounded-[40px]"
      :style="{ backgroundImage: `url(${backgroundImage})` }"
    >
      <!-- <div class="absolute inset-0 bg-black bg-opacity-20 rounded-lg"></div> -->

      <!-- Content -->
      <div class="relative z-10 w-full px-4 md:px-8 text-center">
        <CallToActionText
          title="Ready To Simplify Your"
          highlight="Business?"
          layout="center"
        />
        <div class="mt-6 md:mt-[38px]">
          <UiButton
            to="/"
            label="Start a Free Trial"
            class="cursor-pointer"
            @click="openRegisterModal"
          />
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
  </div>
</template>

<script setup lang="ts">
import backgroundImage from "./assets/svgs/readyToSimplify.svg";
// const emit = defineEmits(['button-click'])
// const openSignupModal = () => {
//   emit('button-click');
// }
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
