<template>
  <div class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
    <div class="w-full max-w-md flex flex-col items-center">
      <!-- Header -->
      <div class="flex flex-col items-center mb-8">
        <NuxtLink to="/">
          <img src="/assets/svgs/sociair-new-logo.svg" class="w-80" />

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
        <h2 class="text-[22px] font-bold text-[#475569] mb-2">
          Choose Organization
        </h2>

        <p class="text-[13px] text-[#64748B] mb-8">
          Please select your organization
        </p>

        <!-- Tenant List -->
        <ul class="w-full flex flex-col gap-4">
          <li
            v-for="tenant in tenants"
            :key="tenant.id"
            class="border border-[#E2E8F0] rounded-full px-5 py-4 flex items-center gap-3 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition"
            @click="selectTenant(tenant.domain)"
          >
            <!-- Avatar -->
            <img
              v-if="tenant.image"
              :src="tenant.image"
              alt="Tenant Image"
              class="w-10 h-10 rounded-full object-cover border border-[#E2E8F0]"
            />
            <div
              v-else
              class="bg-[#2563EB] text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold"
            >
              {{ tenant.tenant.name.charAt(0) }}
            </div>

            <!-- Tenant Name -->
            <span class="flex-grow text-sm font-semibold text-[#475569]">
              {{ tenant.tenant.name }}
            </span>

            <!-- Arrow -->
            <HugeiconsIcon
              :icon="CircleArrowRight02Icon"
              :size="22"
              color="#2563EB"
              :stroke-width="1.5"
            />
          </li>
        </ul>
      </div>

      <!-- Footer -->
      <footer class="mt-20 text-[11px] text-gray-400">
        Copyright © Sociair {{ new Date().getFullYear() }}.
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCustomToast } from "#imports";
import type { LoginDataItem } from "@/interfaces/loginInterface";
import { CircleArrowRight02Icon } from "@hugeicons-pro/core-stroke-rounded";
import { HugeiconsIcon } from "@hugeicons/vue";

const { Toast } = useCustomToast();

const props = defineProps<{
  tenants: LoginDataItem[];
  username?: string;
}>();

const selectTenant = (domain?: string | null) => {
  if (!domain) {
    Toast.error("No domain available for this tenant");
    return;
  }

  let redirectUrl = `https://${domain}/login`;

  if (props.username) {
    redirectUrl += `?username=${encodeURIComponent(props.username)}`;
  }

  window.open(redirectUrl, "_blank");
};

definePageMeta({
  layout: "auth",
});
</script>
