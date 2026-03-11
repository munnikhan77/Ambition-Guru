<template>
  <div class="min-h-screen flex flex-col font-sans text-slate-800 bg-white">
    <StepperHeader />

    <main class="grow flex flex-col items-center justify-center px-4 py-12">
      <div class="w-full max-w-4xl">
        <h1 class="text-2xl font-bold text-slate-800 mb-8 text-left md:ml-4">
          Choose your Account Type
        </h1>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
          <div
            v-for="(type, index) in accountTypes"
            :key="index"
            :class="[
              'p-8 rounded-4xl border-2 transition-all cursor-pointer flex flex-col gap-4 h-full',
              selectedType === type.id
                ? 'border-blue-500 bg-blue-50/30'
                : 'border-gray-100 bg-white hover:border-blue-200',
            ]"
            @click="selectedType = type.id"
          >
            <div
              :class="[
                'w-12 h-12 rounded-xl flex items-center justify-center border',
                selectedType === type.id
                  ? 'bg-white border-blue-100'
                  : 'bg-gray-50 border-gray-100',
              ]"
            >
              <HugeiconsIcon
                :icon="type.icon"
                :size="24"
                :class="
                  selectedType === type.id ? 'text-blue-600' : 'text-gray-400'
                "
                :stroke-width="1.5"
              />
            </div>

            <div class="space-y-2">
              <h3
                :class="[
                  'font-bold text-lg',
                  selectedType === type.id ? 'text-blue-600' : 'text-slate-700',
                ]"
              >
                {{ type.title }}
              </h3>
              <p class="text-sm text-gray-400 leading-relaxed">
                You represent an individual or personality who has a significant
                impact on Society.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <StepperFooter :can-proceed="canProceed" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { HugeiconsIcon } from "@hugeicons/vue";
import {
  Briefcase01Icon,
  ShoppingCart02Icon,
  ComputerVideoIcon,
  StarFaceIcon,
} from "@hugeicons-pro/core-stroke-rounded";

import StepperHeader from "./StepperHeader.vue";
import StepperFooter from "./StepperFooter.vue";
import { useRegistrationStore } from "@/stores/registration";

const registrationStore = useRegistrationStore();
const isRestoring = ref(false);

const iconMap: Record<string, any> = {
  Briefcase01Icon,
  ShoppingCart02Icon,
  ComputerVideoIcon,
  StarFaceIcon,
};

const accountTypes = ref<Array<{
  id: string;
  title: string;
  description: string;
  icon: string;
}>>([]);

const fetchAccountTypes = async () => {
  const { $api } = useNuxtApp();
  try {
    const response = await $api.get(`/central/website/get-tenant-types`);
    accountTypes.value = response.data.data.map((item: any) => ({
      id: item.value,
      title: item.label,
      description: item.description,
      icon: iconMap[item.icon] || Briefcase01Icon,
    }));
  } catch (error) {
    console.error("Failed to fetch account types:", error);
  }
};

const selectedType = ref("");
const canProceed = computed(() => !!selectedType.value);

onMounted(async () => {
  isRestoring.value = true;
  registrationStore.restoreFromLocal();
  const savedType = registrationStore.registrationForm.extra?.step4;
  if (savedType) selectedType.value = savedType;
  isRestoring.value = false;

  await fetchAccountTypes();
});

watch(selectedType, (type) => {
  if (isRestoring.value) return;
  registrationStore.registrationForm.extra.step4 = type;
  registrationStore.saveToLocal();
});
</script>
