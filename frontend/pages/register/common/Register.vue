<template>
  <div class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
    <div class="w-full max-w-md flex flex-col items-center">
      <div class="flex flex-col items-center mb-8">
        <NuxtLink to="/">
          <img
            src="/assets/svgs/sociair-new-logo.svg"
            alt="Logo"
            class="w-80"
          />
          <p class="text-xl font-bold text-gray-700 pl-1">
            <span
              class="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent"
            >
              Super App
            </span>
            For Your Businesses
          </p>
        </NuxtLink>
      </div>

      <div class="w-full flex flex-col items-center">
        <h2 class="text-[22px] font-bold text-[#475569] mb-8">
          Registration Form
        </h2>

        <form
          class="w-full flex flex-col gap-5"
          @submit.prevent="handleRegistration"
        >
          <div class="flex flex-col gap-1.5">
            <label class="text-[#64748B] text-[13px] font-medium ml-1"
              >Full Name<span class="text-red-500">*</span></label
            >
            <input
              v-model="registrationForm.full_name"
              type="text"
              placeholder="eg. Ram Thapa"
              :class="[
                'w-full border rounded-full px-5 py-4.5 text-sm outline-none transition-colors',
                errors.full_name
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-[#E2E8F0] focus:border-blue-400',
              ]"
              @blur="validateField('full_name')"
            />

            <p v-if="errors.full_name" class="text-xs text-red-500 ml-2">
              {{ errors.full_name }}
            </p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-[#64748B] text-[13px] font-medium ml-1"
              >Email Address<span class="text-red-500">*</span></label
            >
            <input
              v-model="registrationForm.email"
              type="text"
              placeholder="eg. ram.thapa@example.com"
              :class="[
                'w-full border rounded-full px-5 py-4.5 text-sm outline-none transition-colors',
                errors.email
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-[#E2E8F0] focus:border-blue-400',
              ]"
              @blur="validateField('email')"
            />

            <p v-if="errors.email" class="text-xs text-red-500 ml-2">
              {{ errors.email }}
            </p>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[#64748B] text-[13px] font-medium ml-1"
              >Mobile Number<span class="text-red-500">*</span></label
            >
            <div ref="dropdownRef" class="relative w-full">
              <div
                class="flex items-center border rounded-full focus-within:border-blue-400"
                :class="
                  errors.mobile_number ? 'border-red-400' : 'border-[#E2E8F0]'
                "
              >
                <button
                  type="button"
                  class="flex items-center gap-1.5 px-4 py-4 bg-gray-50 border-r border-[#E2E8F0] rounded-l-full shrink-0 cursor-pointer"
                  @click.stop="toggleDropdown"
                >
                  <span class="text-base leading-none">{{
                    selectedCountry.flag
                  }}</span>
                  <span class="text-sm text-gray-700 tabular-nums">{{
                    selectedCountry.dialCode
                  }}</span>
                  <svg
                    class="w-3 h-3 text-gray-400 transition-transform duration-200"
                    :class="showDropdown ? 'rotate-180' : ''"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
                <input
                  v-model="registrationForm.mobile_number"
                  type="tel"
                  placeholder="Mobile number"
                  maxlength="10"
                  class="flex-1 px-4 py-4 text-sm outline-none bg-transparent rounded-r-full"
                  @blur="validateField('mobile_number')"
                />
              </div>
              <Teleport to="body">
                <div
                  v-if="showDropdown"
                  data-phone-dropdown
                  class="fixed z-[9999] bg-white border border-[#E2E8F0] rounded-xl shadow-xl overflow-hidden"
                  :style="dropdownStyle"
                >
                  <div class="p-2 border-b border-[#E2E8F0] bg-white">
                    <input
                      ref="searchInputRef"
                      v-model="searchQuery"
                      type="text"
                      placeholder="Search country or dial code..."
                      class="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
                      @click.stop
                    />
                  </div>
                  <div class="overflow-y-auto max-h-64">
                    <div
                      v-if="filteredCountries.length === 0"
                      class="px-4 py-4 text-sm text-gray-400 text-center"
                    >
                      No countries found
                    </div>
                    <button
                      v-for="c in filteredCountries"
                      :key="c.iso2"
                      type="button"
                      class="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-blue-50 transition-colors text-left cursor-pointer truncate"
                      :class="
                        c.iso2 === selectedCountry.iso2
                          ? 'bg-blue-50 font-medium'
                          : ''
                      "
                      @click.stop="selectCountry(c)"
                    >
                      <span class="text-base w-6 text-center shrink-0">{{
                        c.flag
                      }}</span>
                      <span class="text-gray-400 w-12 shrink-0 tabular-nums">{{
                        c.dialCode
                      }}</span>
                      <span class="text-gray-700 truncate">{{ c.name }}</span>
                    </button>
                  </div>
                </div>
              </Teleport>
            </div>
            <p v-if="errors.mobile_number" class="text-xs text-red-500 ml-2">
              {{ errors.mobile_number }}
            </p>
          </div>

          <button
            type="submit"
            class="cursor-pointer mt-2 bg-[#2563EB] hover:bg-blue-700 text-white rounded-full py-4.5 text-[15px] font-semibold w-full transition-all shadow-sm"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? "Sending Otp..." : "Register" }}
          </button>

          <div class="flex items-center my-2">
            <div class="flex-grow border-t border-dashed border-gray-300"></div>
            <span class="px-3 text-[12px] font-bold text-gray-400">OR</span>
            <div class="flex-grow border-t border-dashed border-gray-300"></div>
          </div>

          <!-- <button type="button"
            class="cursor-pointer border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] rounded-full py-4.5 text-[15px] font-bold flex justify-center gap-3 items-center hover:bg-blue-100 transition-colors"
            @click="handleGoogleSignup">
            <img src="/assets/svgs/google-logo.svg" class="w-5 h-5" alt="G" />
            Sign Up using Google
          </button> -->
        </form>

        <div class="mt-6 text-center">
          <p class="text-[13px] text-[#64748B] font-medium">
            Already have an account?
            <button
              class="text-[#3B82F6] font-bold hover:underline ml-0.5 cursor-pointer"
              @click="$router.push('/login')"
            >
              Login
            </button>
          </p>
        </div>
      </div>

      <footer class="mt-20 text-[11px] text-gray-400">
        Copyright © Sociair {{ new Date().getFullYear() }}.
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed, nextTick, reactive } from "vue";
import { useRegistrationStore } from "~/stores/registration";
import { storeToRefs } from "pinia";
import { useCustomToast } from "@/composables/useCustomToast";
import { useStepperStore } from "~/stores/stepperStore";
import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";

interface CountryOption {
  iso2: CountryCode;
  dialCode: string;
  name: string;
  flag: string;
}

const displayNames = new Intl.DisplayNames(["en"], { type: "region" });

function iso2ToFlag(iso2: string): string {
  return iso2
    .toUpperCase()
    .split("")
    .map((c) => String.fromCodePoint(0x1f1e6 - 65 + c.charCodeAt(0)))
    .join("");
}

function buildCountryList(): CountryOption[] {
  return getCountries()
    .map((iso2: CountryCode) => ({
      iso2,
      dialCode: "+" + getCountryCallingCode(iso2),
      name: displayNames.of(iso2) ?? iso2,
      flag: iso2ToFlag(iso2),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

const allCountries = buildCountryList();

const registrationStore = useRegistrationStore();
const { registrationForm } = storeToRefs(registrationStore);
const { Toast } = useCustomToast();

const isSubmitting = ref(false);
const stepperStore = useStepperStore();

const errors = reactive({
  full_name: "",
  email: "",
  mobile_number: "",
});

const showDropdown = ref(false);
const searchQuery = ref("");
const dropdownRef = ref<HTMLElement | null>(null);
const searchInputRef = ref<HTMLInputElement | null>(null);
const dropdownStyle = ref<Record<string, string>>({
  width: "250px",
});

const selectedCountry = ref<CountryOption>(
  (allCountries.find((c) => c.iso2 === "NP") ?? allCountries[0])!,
);

const filteredCountries = computed(() => {
  const q = searchQuery.value.toLowerCase().trim().replace(/^\+/, "");
  if (!q) return allCountries;
  return allCountries.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.dialCode.replace("+", "").includes(q) ||
      c.iso2.toLowerCase().includes(q),
  );
});

function updateDropdownPosition() {
  if (!dropdownRef.value) return;
  const rect = dropdownRef.value.getBoundingClientRect();
  dropdownStyle.value = {
    top: `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
    width: "250px",
  };
}

const toggleDropdown = async () => {
  if (!showDropdown.value) {
    updateDropdownPosition();
    showDropdown.value = true;
    searchQuery.value = "";
    await nextTick();
    searchInputRef.value?.focus();
  } else {
    showDropdown.value = false;
  }
};

const selectCountry = (c: CountryOption) => {
  selectedCountry.value = c;
  showDropdown.value = false;
  searchQuery.value = "";
};

const handleOutsideClick = (e: MouseEvent) => {
  const target = e.target as Node;
  const teleportedDropdown = document.querySelector("[data-phone-dropdown]");
  if (
    dropdownRef.value?.contains(target) ||
    teleportedDropdown?.contains(target)
  )
    return;
  showDropdown.value = false;
};

const handleRepositionEvents = () => {
  if (showDropdown.value) updateDropdownPosition();
};

onMounted(() => {
  document.addEventListener("click", handleOutsideClick);
  window.addEventListener("scroll", handleRepositionEvents, true);
  window.addEventListener("resize", handleRepositionEvents);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleOutsideClick);
  window.removeEventListener("scroll", handleRepositionEvents, true);
  window.removeEventListener("resize", handleRepositionEvents);
});

type ErrorKey = keyof typeof errors;

const validateField = (field: ErrorKey) => {
  const form = registrationForm.value;

  switch (field) {
    case "full_name":
      errors.full_name = form.full_name?.trim() ? "" : "Full name is required";
      break;

    case "email":
      if (!form.email?.trim()) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        errors.email = "Enter a valid email";
      } else {
        errors.email = "";
      }
      break;

    case "mobile_number": {
      const mobile = form.mobile_number?.trim() ?? "";

      if (!mobile) {
        errors.mobile_number = "Mobile number is required";
      } else if (!/^[0-9]{10}$/.test(mobile)) {
        errors.mobile_number = "Enter a valid 10 digit mobile number";
      } else {
        errors.mobile_number = "";
      }

      break;
    }
  }
};

const validateForm = () => {
  validateField("full_name");
  validateField("email");
  validateField("mobile_number");

  return !Object.values(errors).some((error) => error !== "");
};

const handleRegistration = async () => {
  if (!validateForm()) return;

  isSubmitting.value = true;

  try {
    const fullMobileNumber = `${selectedCountry.value.dialCode}${registrationForm.value.mobile_number}`;
    registrationForm.value.mobile_number = fullMobileNumber;
    registrationStore.saveToLocal();

    await registrationStore.generateOtp({
      email: registrationForm.value.email,
    });

    Toast.success("OTP sent successfully");
    stepperStore.currentStep = 1;
  } catch {
    Toast.error("Registration failed");
  } finally {
    isSubmitting.value = false;
  }
};

// const handleGoogleSignup = () => {
//   google.accounts.id.initialize({
//     client_id: import.meta.env.GOOGLE_OAUTH_CLIENT_ID,
//     callback: handleGoogleResponse
//   });

//   // Show the Google popup
//   google.accounts.id.prompt();
// };

// This function is called after user signs in with Google
// const handleGoogleResponse = async (response: any) => {
//   try {
//     isSubmitting.value = true;

//     // Decode the JWT token to get user info
//     const base64Url = response.credential.split('.')[1];
//     const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//     const user = JSON.parse(decodeURIComponent(escape(window.atob(base64))));

//     const name = user.name;
//     const email = user.email;

//     // Send to your existing registration API
//     const res = await fetch("/api/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, email })
//     });

//     const data = await res.json();

//     if (data.success) {
//       alert("Registered successfully!");
//       // Optionally, redirect user
//     } else {
//       alert("Registration failed: " + data.message);
//     }

//   } catch (error) {
//     console.error(error);
//     alert("Google signup failed");
//   } finally {
//     isSubmitting.value = false;
//   }
// };

onMounted(() => {
  localStorage.removeItem("tenantId");
  registrationStore.restoreFromLocal();
});

watch(
  [
    () => registrationForm.value.full_name,
    () => registrationForm.value.email,
    () => registrationForm.value.mobile_number,
  ],
  () => {
    registrationStore.saveToLocal();
  },
);
</script>
