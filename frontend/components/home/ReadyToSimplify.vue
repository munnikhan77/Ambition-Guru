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
    <!-- Register Modal -->
    <RegisterModal
      v-if="showRegisterModal"
      :show-register-modal="showRegisterModal"
      @close="closeRegisterModal"
      @show-login="showLoginInstead"
    />
  </div>
</template>

<script setup lang="ts">
import backgroundImage from "./assets/svgs/readyToSimplify.svg";

// const emit = defineEmits(['button-click'])
// const openSignupModal = () => {
//   emit('button-click');
// }

// import LoginModal from "~/components/modals/Login.vue";
import RegisterModal from "~/components/modals/RegisterModal.vue";

const showRegisterModal = ref(false);
const showLoginModal = ref(false);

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
</script>
