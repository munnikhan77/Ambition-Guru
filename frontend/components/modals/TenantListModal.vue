<template>
  <div
    v-if="tenants.length > 0"
    class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    @click.self="$emit('close')"
  >
    <div
      class="bg-white w-full max-w-md rounded-3xl shadow-lg p-6 relative flex flex-col gap-6"
    >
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

      <div>
        <h1 class="text-2xl font-semibold text-[#154687]">
          Choose Organization
        </h1>
      </div>

      <div class="flex flex-col gap-3 w-full">
        <p class="text-slate-600 text-lg">Please select your organization</p>

        <ul class="flex flex-col gap-2 max-h-[35vh] overflow-y-auto pr-2">
          <!-- Tenant Item -->
          <li
            v-for="tenant in tenants"
            :key="tenant.id"
            class="border border-[#deeafb] rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:bg-[#f0f8fe] transition-colors"
            @click="selectTenant(tenant.domain)"
          >
            <div
              class="bg-[#154687] text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold"
            >
              {{ tenant.tenant.name.charAt(0) }}
            </div>
            <span class="flex-grow text-lg font-medium text-[#154687]">
              {{ tenant.tenant.name }}
            </span>
            <HugeiconsIcon
              :icon="CircleArrowRight02Icon"
              :size="28"
              color="#154687"
              :stroke-width="1.5"
            />
          </li>
        </ul>
      </div>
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

    console.log("Redirecting to:", redirectUrl);
    window.location.href = redirectUrl;
  };
</script>

<style scoped>
  ul li {
    transition: background-color 0.2s ease;
  }
</style>
