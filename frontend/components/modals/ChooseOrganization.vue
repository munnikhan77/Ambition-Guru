<template>

    <!-- Organization Selector Modal -->
<div>
  <!-- Modal Overlay with blur -->
  <div
    v-if="showOrgModal"
    class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <!-- Modal Box -->
    <div
      class="bg-white w-[443px] max-w-md rounded-2xl shadow-lg p-6 relative flex flex-col gap-6"
    >
      <!-- Close Button -->
      <button
        class="absolute top-3 right-3 p-1 hover:opacity-70 transition-opacity cursor-pointer"
        aria-label="Close"
        @click="showOrgModal = false"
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

      <!-- Header -->
      <div class="flex justify-center items-center">
        <h1 class="text-2xl font-semibold text-[#154687]">
          Choose Organization
        </h1>
      </div>

      <!-- Body -->
      <div class="flex flex-col gap-3 w-full">
        <p class="text-gray-600 text-base">
          Please select your organization
        </p>

        <ul class="flex flex-col gap-2">
          <!-- Organization Item -->
          <li
            v-for="(org, index) in organizations"
            :key="index"
            @click="selectOrganization(org)"
            class="border border-[#deeafb] rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:bg-[#f0f8fe]"
            :class="{'bg-[#f0f8fe]': selectedOrg === org}"
          >
            <img :src="org.icon" alt="Org Icon" class="w-8 h-8" />
            <span class="flex-grow text-lg font-medium text-[#154687]">
              {{ org.name }}
            </span>
            <img src="/assets/svgs/arrow.svg" alt="Arrow" class="w-6 h-6 rotate-180" />
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

</template>


<script setup>
const showOrgModal = ref(false);

// const openOrgModal = () => {
//   showOrgModal.value = true;
// };

// const closeOrgModal = () => {
//   showOrgModal.value = false;
// };

</script>