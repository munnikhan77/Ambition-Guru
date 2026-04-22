<template>
  <div class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
    <div class="w-full max-w-md flex flex-col items-center">
      <!-- Header -->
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

      <!-- Body -->
      <div class="w-full flex flex-col items-center">
        <h2 class="text-[22px] font-bold text-[#475569] mb-8">
          Login Your Account
        </h2>

        <form class="w-full flex flex-col gap-5" @submit.prevent="handleLogin">
          <!-- Toggle + Label -->
          <div class="flex items-center justify-between mb-1">
            <label class="text-[#64748B] text-[13px] font-medium ml-1">
              Enter login credentials
            </label>
            <button
              type="button"
              class="text-[#3B82F6] text-[12px] font-bold cursor-pointer"
              @click="toggleMode"
            >
              {{ loginMode === 'phone' ? 'Use email/username' : 'Use mobile number' }}
            </button>
          </div>

          <!-- Email/Username Input -->
          <input
            v-if="loginMode === 'text'"
            v-model="username"
            type="text"
            placeholder="Enter your username, email or phone"
            class="w-full border border-[#E2E8F0] rounded-full px-5 py-4.5 text-sm outline-none focus:border-blue-400 placeholder:text-gray-300 transition-colors"
          />

          <!-- Phone Input with Country Code -->
          <div v-else ref="dropdownRef" class="relative w-full">
            <div
              class="flex items-center border rounded-full focus-within:border-blue-400"
              :class="errors.mobile_number ? 'border-red-400' : 'border-[#E2E8F0]'"
            >
              <button
                type="button"
                class="flex items-center gap-1.5 px-4 py-4 bg-gray-50 border-r border-[#E2E8F0] rounded-l-full shrink-0 cursor-pointer"
                @click.stop="toggleDropdown"
              >
                <span class="text-base leading-none">{{ selectedCountry.flag }}</span>
                <span class="text-sm text-gray-700 tabular-nums">{{ selectedCountry.dialCode }}</span>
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
                v-model="phone"
                type="tel"
                placeholder="Mobile number"
                maxlength="10"
                class="flex-1 px-4 py-4 text-sm outline-none bg-transparent rounded-r-full"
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
                    :class="c.iso2 === selectedCountry.iso2 ? 'bg-blue-50 font-medium' : ''"
                    @click.stop="selectCountry(c)"
                  >
                    <span class="text-base w-6 text-center shrink-0">{{ c.flag }}</span>
                    <span class="text-gray-400 w-12 shrink-0 tabular-nums">{{ c.dialCode }}</span>
                    <span class="text-gray-700 truncate">{{ c.name }}</span>
                  </button>
                </div>
              </div>
            </Teleport>
          </div>

          <!-- Login Button -->
          <button
            type="submit"
            class="cursor-pointer mt-2 bg-[#2563EB] hover:bg-blue-700 text-white rounded-full py-4.5 text-[15px] font-semibold w-full transition-all shadow-sm"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? "Logging in..." : "Login" }}
          </button>
        </form>

        <!-- Register Link -->
        <div class="mt-6 text-center">
          <p class="text-[13px] text-[#64748B] font-medium">
            Don't have an account?
            <button
              class="text-[#3B82F6] font-bold hover:underline ml-0.5 cursor-pointer"
              @click="$router.push('/register')"
            >
              Register
            </button>
          </p>
        </div>
      </div>

      <!-- Footer -->
      <footer class="mt-20 text-[11px] text-gray-400">
        Copyright © Sociair {{ new Date().getFullYear() }}.
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";
import { useCustomToast } from "@/composables/useCustomToast";
import { useFormStore } from "@/stores/forms";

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

const props = defineProps<{
  nextStep: (tenants: any[], username: string) => void;
  prevStep?: () => void;
}>();

const username = ref("");
const phone = ref("");
const loginMode = ref<"text" | "phone">("text");
const isSubmitting = ref(false);
const showDropdown = ref(false);
const searchQuery = ref("");
const dropdownRef = ref<HTMLElement | null>(null);
const searchInputRef = ref<HTMLInputElement | null>(null);
const dropdownStyle = ref<Record<string, string>>({ width: "250px" });
const errors = ref({ mobile_number: "" });

const { Toast } = useCustomToast();
const formStore = useFormStore();

const selectedCountry = ref<CountryOption>(
  (allCountries.find((c) => c.iso2 === "NP") ?? allCountries[0])!
);

const filteredCountries = computed(() => {
  const q = searchQuery.value.toLowerCase().trim().replace(/^\+/, "");
  if (!q) return allCountries;
  return allCountries.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.dialCode.replace("+", "").includes(q) ||
      c.iso2.toLowerCase().includes(q)
  );
});

const toggleMode = () => {
  loginMode.value = loginMode.value === "text" ? "phone" : "text";
  showDropdown.value = false;
};

const updateDropdownPosition = () => {
  if (!dropdownRef.value) return;
  const rect = dropdownRef.value.getBoundingClientRect();
  dropdownStyle.value = {
    top: `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
    width: "250px",
  };
};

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

const validateInput = () => {
  if (loginMode.value === "phone") {
    const mobile = phone.value.trim();
    if (!mobile) {
      errors.value.mobile_number = "Mobile number is required";
      return false;
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
      errors.value.mobile_number = "Enter a valid 10 digit mobile number";
      return false;
    }
    errors.value.mobile_number = "";
    return true;
  } else {
    const trimmed = username.value.trim();
    if (!trimmed) {
      Toast.error("Please enter your username, email or phone number");
      return false;
    }
    return true;
  }
};

const handleLogin = async () => {
  if (!validateInput()) return;

  isSubmitting.value = true;
  try {
    const finalUsername =
      loginMode.value === "phone"
        ? `${selectedCountry.value.dialCode}${phone.value}`
        : username.value.trim();
    const response = await formStore.login({ username: finalUsername });

    if (!response || !response.data || response.data.length === 0) {
      Toast.error("User not found");
      return;
    }

    if (response.data.length === 1) {
      const domain = response.data[0]?.domain;
      if (domain) {
        Toast.success("Login successful");
        window.location.href = `https://${domain}`;
      } else {
        Toast.error("No domain available for this tenant");
      }
    } else {
      props.nextStep(response.data, finalUsername);
    }
  } catch (err: any) {
    const msg = err?.response?.data?.message || "Something went wrong. Please try again.";
    Toast.error(msg);
  } finally {
    isSubmitting.value = false;
  }
};
</script>