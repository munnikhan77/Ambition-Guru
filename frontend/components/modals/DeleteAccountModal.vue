<template>
    <div>
      <!-- Delete Account Modal -->
      <div
        v-if="showDeleteModal"
        class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
      >
        <!-- Modal Box -->
        <div
          class="bg-white w-[640px] max-w-lg rounded-3xl shadow-lg p-6 relative flex flex-col gap-6"
        >
          <!-- Close Button -->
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
  
          <!-- Header -->
          <div class="flex flex-col gap-3 items-center">
            <img src="/assets/svgs/sociair-logo.svg" alt="Logo" class="w-28" />
            <h2 class="text-xl font-semibold text-[#154687]">
              Delete Account
            </h2>
            <p class="text-gray-500 text-sm text-center">
              Please confirm your mobile number and give a reason for account deletion.
            </p>
          </div>
  
          <!-- Body -->
          <form class="flex flex-col gap-4 w-full" @submit.prevent="handleDelete">
            <!-- Mobile Number -->
            <div class="flex flex-col gap-2">
              <label for="mobile" class="text-gray-500 text-sm font-medium pl-4">
                Mobile Number <span class="text-red-500 font-bold">*</span>
              </label>
              <div class="bg-white border border-red-200 rounded-full px-6 py-4">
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
              <label for="remarks" class="text-gray-500 text-sm font-medium pl-4">
                Remarks (Why do you want to delete your account?) <span class="text-red-500 font-bold">*</span>
              </label>
              <textarea
                v-model="deleteForm.remarks"
                required
                placeholder="Enter your reason..."
                rows="4"
                class="w-full border border-red-200 rounded-2xl px-6 py-4 bg-white outline-none text-gray-700 text-sm resize-none"
              ></textarea>
            </div>
  
            <!-- Delete Button -->
            <button
              type="submit"
              class="bg-red-500 text-white rounded-full py-3 text-lg font-medium w-full mt-2 cursor-pointer"
              :disabled="isDeleting"
            >
              {{ isDeleting ? "Deleting..." : "Delete Account" }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from "vue";
  import { useToast } from "@/composables/useToast";
  import { useFormStore } from "@/stores/forms";
  
  const props = defineProps({
    showDeleteModal: {
      type: Boolean,
      default: false,
    },
  });
  
  const emit = defineEmits(["close", "delete-success"]);
  
  const formStore = useFormStore();
  const { Toast } = useToast();
  const deleteForm = ref({ phone: "", remarks: "" });
  const isDeleting = ref(false);
  
  const handleDelete = async () => {
    isDeleting.value = true;
    try {
      await formStore.deleteAccount(deleteForm.value);
      deleteForm.value = { phone: "", remarks: "" };
      emit("delete-success");
      emit("close");
    } catch (err) {
      console.error(err);
      Toast.error("Account deletion failed");
    } finally {
      isDeleting.value = false;
    }
  };
  </script>
  