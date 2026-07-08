<template>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div 
      v-if="isOpen" 
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[3px] select-none"
      @click.self="closeModal"
    >
      
      <!-- Modal Container Card -->
      <transition
        enter-active-class="transition duration-300 ease-out delay-75 transform"
        enter-from-class="opacity-0 scale-95 translate-y-4"
        enter-to-class="opacity-100 scale-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in transform"
        leave-from-class="opacity-100 scale-100 translate-y-0"
        leave-to-class="opacity-0 scale-95 translate-y-4"
      >
        <div class="bg-white rounded-[8px] p-6 max-w-[530px] w-full shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border border-gray-100 flex flex-col gap-4 animate-scale-up">
  

            <img v-if="websiteInforStore.popupSettings.popup_image" :src="websiteInforStore.popupSettings.popup_image" class=h-full w-auto alt="Ambition Guru Logo"/>
              <img v-else src="/public/popupimage.jpg" class="h-full w-auto" alt="Ambition Guru Logo"/>
        
          
          <div class="flex items-center justify-end gap-3 w-full mt-2">
            <button 
              class="bg-[#e5e7eb] hover:bg-gray-300 text-[#1f2937] text-[13px] font-bold px-5 py-2.5 rounded-[6px] active:scale-[0.97] transition-all duration-150 cursor-pointer"
              @click="closeModal"
            >
              Close
            </button>
            <button 
              class="bg-[#0088ff] hover:bg-[#0077ee] text-white text-[13px] font-bold px-5 py-2.5 rounded-[6px] active:scale-[0.97] transition-all duration-150 cursor-pointer shadow-md"
              @click="handleApply"
            >
              Apply Now
            </button>
          </div>

        </div>
      </transition>

    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter, useState } from "#imports";
import { useWebsiteInfoStore } from '~/stores/websiteinfo';
const websiteInforStore = useWebsiteInfoStore()

const router = useRouter();
const isOpen = ref(false);

const closeModal = () => {
  isOpen.value = false;
};

const handleApply = () => {
  closeModal();
  router.push("/apply");
};

// useState is preserved during client-side navigation but resets on hard reload
const hasSeenModal = useState('hasSeenAdmissionModal', () => false);

onMounted(() => {
  if (!hasSeenModal.value) {
    setTimeout(() => {
      isOpen.value = true;
      hasSeenModal.value = true;
    }, 800);
  }
});
</script>

<style scoped>
.huge-outline-text {
  color: white;
  -webkit-text-stroke: 3.5px #153457;
  text-shadow: 0 4px 12px rgba(21, 52, 87, 0.08);
}
</style>
