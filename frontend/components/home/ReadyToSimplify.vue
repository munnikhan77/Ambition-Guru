<template>
  <div class="px-4 md:px-8 lg:px-30 py-12 md:py-20 relative overflow-hidden">
    <div
      class="max-w-[1000px] w-full mx-auto relative min-h-[14rem] lg:min-h-[18rem] flex items-center justify-center bg-cover bg-center bg-no-repeat rounded-[40px]"
      :style="{ backgroundImage: `url(${backgroundImage})` }"
    >
      <!-- Overlay for better text readability (optional) -->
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
            @click="openSignupModal"
          />
        </div>
      </div>
    </div>
    <!-- Register Modal -->
    <RegisterModal
      v-if="showSignupModal"
      :show-signup-modal="showSignupModal"
      @close="closeSignupModal"
      @show-login="showLoginInstead"
    />
  </div>
</template>

<script setup lang="ts">
// Import the image - this is the recommended approach for Vite/Vue 3
import backgroundImage from "./assets/svgs/readyToSimplify.svg";

// Alternative approach if you're using a different build system:
// const backgroundImage = '/assets/svgs/readyToSimplify.svg';

// Or if the image is in the public folder:
// const backgroundImage = '/readyToSimplify.svg';

// const emit = defineEmits(['button-click'])
// const openSignupModal = () => {
//   emit('button-click');
// }

// import LoginModal from "~/components/modals/Login.vue";
import RegisterModal from "~/components/modals/RegisterModal.vue";

const showSignupModal = ref(false);
const showLoginModal = ref(false);

const openSignupModal = () => {
  showSignupModal.value = true;
};

const closeSignupModal = () => {
  showSignupModal.value = false;
};

const showLoginInstead = () => {
  showSignupModal.value = false;
  showLoginModal.value = true;
};
</script>
