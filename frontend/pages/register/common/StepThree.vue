<template>
  <div class="min-h-screen flex flex-col font-sans text-slate-800 bg-white">
    <StepperHeader />

    <main class="flex-grow flex flex-col items-center justify-center px-4 py-12">
      <div class="w-full max-w-2xl">
        <h1 class="text-2xl font-bold text-slate-800 mb-8 text-left">
          Tell us about your organization
        </h1>

        <form class="space-y-6" @submit.prevent>
          <div class="flex flex-col gap-2">
            <label class="text-sm font-semibold text-slate-600">
              Organization name <span class="text-red-500">*</span>
            </label>
            <input
              v-model="registrationStore.registrationForm.organization_name"
              type="text"
              placeholder="eg. Sociair"
              :class="[
                'w-full px-5 py-4 rounded-full border bg-gray-50/30 focus:outline-none transition-all placeholder:text-gray-300',
                errors.organization_name
                  ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'border-gray-100 focus:border-blue-400 focus:ring-1 focus:ring-blue-400',
              ]"
              @blur="validateField('organization_name')"
            />
            <p v-if="errors.organization_name" class="text-xs text-red-500 font-medium px-4">
              {{ errors.organization_name }}
            </p>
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
                :class="[
                  'w-full px-5 py-4 rounded-full border bg-gray-50/30 focus:outline-none transition-all placeholder:text-gray-300',
                  errors.full_name
                    ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                    : 'border-gray-100 focus:border-blue-400 focus:ring-1 focus:ring-blue-400',
                ]"
                @blur="validateField('full_name')"
              />
              <p v-if="errors.full_name" class="text-xs text-red-500 font-medium px-4">
                {{ errors.full_name }}
              </p>
            </div>

            <div class="flex flex-col gap-2">
              <label class="text-sm font-semibold text-slate-600">
                Mobile Number <span class="text-red-500">*</span>
              </label>
              <input
                v-model="registrationStore.registrationForm.mobile_number"
                type="text"
                placeholder="eg. 9800000001"
                maxlength="10"
                :class="[
                  'w-full px-5 py-4 rounded-full border bg-gray-50/30 focus:outline-none transition-all placeholder:text-gray-300',
                  errors.mobile_number
                    ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                    : 'border-gray-100 focus:border-blue-400 focus:ring-1 focus:ring-blue-400',
                ]"
                @blur="validateField('mobile_number')"
              />
              <p v-if="errors.mobile_number" class="text-xs text-red-500 font-medium px-4">
                {{ errors.mobile_number }}
              </p>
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
                :class="[
                  'w-full px-5 py-4 rounded-full border bg-gray-50/30 focus:outline-none transition-all placeholder:text-gray-300 pr-36',
                  domainStatus === 'available'
                    ? 'border-green-400 focus:border-green-400 focus:ring-1 focus:ring-green-400'
                    : domainStatus === 'taken' || errors.domain_name
                    ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                    : 'border-gray-100 focus:border-blue-400 focus:ring-1 focus:ring-blue-400',
                ]"
                @input="onDomainInput"
                @blur="validateField('domain_name')"
              />

              <div class="absolute right-5 flex items-center gap-2 pointer-events-none">
                <svg
                  v-if="domainStatus === 'checking'"
                  class="animate-spin h-4 w-4 text-blue-400 shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>

                <svg
                  v-else-if="domainStatus === 'available'"
                  class="h-4 w-4 text-green-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>

                <svg
                  v-else-if="domainStatus === 'taken'"
                  class="h-4 w-4 text-red-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>

                <span class="text-gray-400 text-sm">.sociair.io</span>
              </div>
            </div>

            <p v-if="errors.domain_name && domainStatus === 'idle'" class="text-xs text-red-500 font-medium px-4">
              {{ errors.domain_name }}
            </p>

            <p v-else-if="domainStatus === 'available'" class="text-xs text-green-600 font-medium px-4">
              ✓ This domain is available
            </p>

            <div v-else-if="domainStatus === 'taken'" class="px-4 space-y-2">
              <p class="text-xs text-red-500 font-medium">
                ✗ This domain is already taken. Try one of these instead:
              </p>
              <div v-if="suggestedDomains.length" class="flex flex-wrap gap-2 mt-1">
                <button
                  v-for="suggestion in suggestedDomains"
                  :key="suggestion"
                  type="button"
                  class="px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 hover:border-blue-400 transition-all"
                  @click="applySuggestion(suggestion)"
                >
                  {{ suggestion }}<span class="text-blue-400">.sociair.io</span>
                </button>
              </div>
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
            <p v-if="errors.employee_range" class="text-xs text-red-500 font-medium px-1">
              {{ errors.employee_range }}
            </p>
          </div>
        </form>
      </div>
    </main>

    <StepperFooter :can-proceed="canProceed" @proceed="onProceed" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted, computed } from "vue";
import StepperHeader from "./StepperHeader.vue";
import StepperFooter from "./StepperFooter.vue";
import { useRegistrationStore } from "@/stores/registration";

const registrationStore = useRegistrationStore();
const { $api } = useNuxtApp();

const employeeRanges = ["1-10", "11-50", "51-250", "251-500", "500+"];

const selectedRange = ref("");
const isRestoring = ref(false);

type DomainStatus = "idle" | "checking" | "available" | "taken";
const domainStatus = ref<DomainStatus>("idle");
const suggestedDomains = ref<string[]>([]);
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

const errors = reactive({
  organization_name: "",
  full_name: "",
  mobile_number: "",
  domain_name: "",
  employee_range: "",
});

type ErrorKey = keyof typeof errors;

const validateField = (field: ErrorKey) => {
  const form = registrationStore.registrationForm;

  switch (field) {
    case "organization_name":
      errors.organization_name = form.organization_name?.trim()
        ? ""
        : "Organization name is required.";
      break;

    case "full_name":
      errors.full_name = form.full_name?.trim()
        ? ""
        : "Full name is required.";
      break;

    case "mobile_number": {
      const mobile = form.mobile_number?.trim() ?? "";
      if (!mobile) {
        errors.mobile_number = "Mobile number is required.";
      } else if (!/^[0-9]{10}$/.test(mobile)) {
        errors.mobile_number = "Enter a valid 10-digit mobile number.";
      } else {
        errors.mobile_number = "";
      }
      break;
    }

    case "domain_name": {
      const domain = form.domain_name?.trim() ?? "";
      if (!domain) {
        errors.domain_name = "Domain name is required.";
      } else if (!/^[a-z0-9-]+$/.test(domain)) {
        errors.domain_name = "Only lowercase letters, numbers, and hyphens allowed.";
      } else {
        errors.domain_name = "";
      }
      break;
    }

    case "employee_range":
      errors.employee_range = selectedRange.value
        ? ""
        : "Please select an employee range.";
      break;
  }
};

const validateAll = () => {
  (Object.keys(errors) as ErrorKey[]).forEach(validateField);
};

const canProceed = computed(() => {
  const form = registrationStore.registrationForm;

  const fieldsValid =
    !!form.organization_name?.trim() &&
    !!form.full_name?.trim() &&
    /^[0-9]{10}$/.test(form.mobile_number?.trim() ?? "") &&
    !!form.domain_name?.trim() &&
    /^[a-z0-9-]+$/.test(form.domain_name.trim()) &&
    domainStatus.value === "available" &&
    !!selectedRange.value;

  const noErrors = Object.values(errors).every((e) => e === "");

  return fieldsValid && noErrors;
});

const generateSuggestions = (domain: string): string[] => {
  const base = domain.toLowerCase().replace(/[^a-z0-9-]/g, "");
  const suggestions: string[] = [];
  const suffixes = ["hq", "app", "team", "hub", "pro"];
  const prefixes = ["my", "get", "the", "go"];

  for (const suffix of suffixes) {
    if (suggestions.length >= 5) break;
    suggestions.push(`${base}${suffix}`);
  }
  for (const prefix of prefixes) {
    if (suggestions.length >= 5) break;
    suggestions.push(`${prefix}${base}`);
  }

  return suggestions.slice(0, 5);
};

const checkDomainExists = async (domain: string) => {
  try {
    const response = await $api.post(`/central/website/check-domain-exist`, { domain });
    return response.data;
  } catch (error: any) {
    return error?.response?.data ?? null;
  }
};

const onDomainInput = () => {
  const domain = registrationStore.registrationForm.domain_name?.trim();

  if (debounceTimer) clearTimeout(debounceTimer);
  suggestedDomains.value = [];

  if (!domain) {
    domainStatus.value = "idle";
    errors.domain_name = "Domain name is required.";
    return;
  }

  if (!/^[a-z0-9-]+$/.test(domain)) {
    domainStatus.value = "idle";
    errors.domain_name = "Only lowercase letters, numbers, and hyphens allowed.";
    return;
  }

  errors.domain_name = "";
  domainStatus.value = "checking";

  debounceTimer = setTimeout(async () => {
    const result = await checkDomainExists(domain);

    if (result?.code === 206) {
      domainStatus.value = "taken";
      suggestedDomains.value = generateSuggestions(domain);
    } else {
      domainStatus.value = "available";
      suggestedDomains.value = [];
    }
  }, 600);
};

const applySuggestion = (suggestion: string) => {
  registrationStore.registrationForm.domain_name = suggestion;
  onDomainInput();
};

const selectRange = (range: string) => {
  selectedRange.value = range;
  errors.employee_range = "";
};

const onProceed = () => {
  validateAll();
  if (!canProceed.value) return;
};

watch(selectedRange, (range) => {
  if (isRestoring.value) return;
  registrationStore.registrationForm.extra.step3 = range;
  registrationStore.saveToLocal();
});

watch(
  () => ({
    organization_name: registrationStore.registrationForm.organization_name,
    full_name: registrationStore.registrationForm.full_name,
    mobile_number: registrationStore.registrationForm.mobile_number,
    domain_name: registrationStore.registrationForm.domain_name,
  }),
  () => {
    if (isRestoring.value) return;
    registrationStore.saveToLocal();
  },
  { deep: true }
);

onMounted(() => {
  isRestoring.value = true;
  registrationStore.restoreFromLocal();

  const form = registrationStore.registrationForm;

  if (form.extra?.step3) {
    selectedRange.value = form.extra.step3;
  }

  if (form.domain_name) {
    onDomainInput();
  }

  isRestoring.value = false;
});
</script>