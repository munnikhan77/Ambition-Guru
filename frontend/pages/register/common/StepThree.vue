<template>
  <div class="min-h-screen flex flex-col font-sans text-slate-800 bg-white">
    <StepperHeader />

    <main
      class="flex-grow flex flex-col items-center justify-center px-4 py-12"
    >
      <div class="w-full max-w-2xl">
        <h1 class="text-2xl font-bold text-slate-800 mb-8 text-left">
          Tell us about your organization
        </h1>

        <form class="space-y-6">
          <div class="flex flex-col gap-2">
            <label class="text-sm font-semibold text-slate-600">
              Organization name <span class="text-red-500">*</span>
            </label>
            <input
              v-model="registrationStore.registrationForm.organization_name"
              type="text"
              placeholder="eg. Sociair"
              class="w-full px-5 py-4.5 rounded-full border border-gray-100 bg-gray-50/30 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-all placeholder:text-gray-300"
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="flex flex-col gap-2">
              <label class="text-sm font-semibold text-slate-600">
                Full Name <span class="text-red-500">*</span>
              </label>
              <input
                v-model="registrationStore.registrationForm.full_name"
                type="text"
                placeholder="eg. Ram Thapa"
                class="w-full px-5 py-4.5 rounded-full border border-gray-100 bg-gray-50/30 focus:outline-none focus:border-blue-400 transition-all placeholder:text-gray-300"
              />
            </div>
            <div class="flex flex-col gap-2">
              <label class="text-sm font-semibold text-slate-600">
                Mobile Number <span class="text-red-500">*</span>
              </label>
              <input
                v-model="registrationStore.registrationForm.mobile_number"
                type="text"
                placeholder="eg. 9800000001"
                class="w-full px-5 py-4.5 rounded-full border border-gray-100 bg-gray-50/30 focus:outline-none focus:border-blue-400 transition-all placeholder:text-gray-300"
              />
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-sm font-semibold text-slate-600">
              Domain Name <span class="text-red-500">*</span>
            </label>
            <div class="relative flex items-center">
              <input
                v-model="registrationStore.registrationForm.domain_name"
                type="text"
                placeholder="Enter a domain name"
                class="w-full px-5 py-4.5 rounded-full border border-gray-100 bg-gray-50/30 focus:outline-none focus:border-blue-400 transition-all placeholder:text-gray-300"
              />
              <span class="absolute right-5 text-gray-400 text-sm"
                >.sociair.io</span
              >
            </div>
          </div>

          <div class="flex flex-col gap-4">
            <label class="text-sm font-semibold text-slate-600">
              How many employees are there in your company?
            </label>
            <div class="flex flex-wrap gap-3">
              <button
                v-for="range in employeeRanges"
                :key="range"
                type="button"
                :class="[
                  'px-6 py-2 rounded-full border text-sm font-medium transition-all',
                  selectedRange === range
                    ? 'border-blue-500 bg-blue-50 text-blue-600'
                    : 'border-gray-100 text-gray-500 hover:border-blue-200',
                ]"
                @click="selectRange(range)"
              >
                {{ range }}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>

    <StepperFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import StepperHeader from "./StepperHeader.vue";
import StepperFooter from "./StepperFooter.vue";
import { useRegistrationStore } from "@/stores/registration";

const registrationStore = useRegistrationStore();

const employeeRanges = ["1-10", "11-50", "51-250", "251-500", "500+"];

const selectedRange = ref(registrationStore.registrationForm.extra.step3 || "");

const selectRange = (range: string) => {
  selectedRange.value = range;
};

watch(selectedRange, (range) => {
  registrationStore.registrationForm.extra.step3 = range;
  registrationStore.saveToLocal();
});
</script>
