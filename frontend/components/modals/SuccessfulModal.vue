<template>
  <div
    class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    @click.self="closeModal"
  >
    <div
      class="bg-white rounded-3xl shadow-lg p-6 w-full max-w-md sm:max-w-lg flex flex-col gap-6 relative"
      tabindex="0"
      @keydown.esc="closeModal"
    >
      <!-- Header with close button -->
      <header class="flex justify-end">
        <button
          class="absolute top-1 right-1 p-1 hover:opacity-70 transition-opacity cursor-pointer"
          aria-label="Close"
          @click="closeModal"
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
      </header>

      <!-- Body -->
      <div class="flex flex-col items-center gap-3 text-center">
        <div class="w-42 h-42 flex justify-center items-center">
          <img
            src="/assets/svgs/registration-sucessfull.svg"
            class="w-full h-full object-contain scale-125"
            alt="Registration Successful"
          />
        </div>
        <h1 class="text-[#154687] text-3xl font-semibold">
          {{ statusTitle }}
        </h1>
        <p class="text-slate-500 max-w-sm">
          {{ statusMessage }}
        </p>
      </div>

      <!--Go back to homepage button-->
      <div class="flex justify-center mt-4">
        <NuxtLink
          to="/"
          class="rounded-full text-[20px] bg-[#2374E1] text-white font-medium px-6 py-4 hover:bg-[#1d67c7] transition cursor-pointer w-[392px] h-[54px] flex justify-center items-center"
          @click="closeModal"
        >
          Go back to homepage
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  statusTitle: {
    type: String,
    default: "Registration Successful",
  },
  statusMessage: {
    type: String,
    default:
      "Thank you for registering! Our team will reach out to you shortly. We appreciate your patience.",
  },
});

const emit = defineEmits(["close"]);

const closeModal = () => {
  emit("close");
};
</script>
