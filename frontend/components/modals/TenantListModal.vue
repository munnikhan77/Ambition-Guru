<template>
  <div
    v-if="tenants.length > 0"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
    @click.self="$emit('close')"
  >
    <div
      class="flex flex-col gap-4 w-full max-w-md bg-white p-6 rounded-xl shadow-lg relative"
    >
      <button
        class="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        @click="$emit('close')"
      >
        ✕
      </button>

      <h2 class="text-xl font-semibold text-blue-600 text-center">
        Log me in to
      </h2>

      <ul class="flex flex-col gap-3 max-h-[35vh] overflow-y-auto pr-2">
        <li
          v-for="tenant in tenants"
          :key="tenant.id"
          class="flex items-center justify-between border border-blue-600 rounded-md px-4 py-3 cursor-pointer hover:bg-blue-50 transition"
          @click="selectTenant(tenant.domain)"
        >
          <div class="flex items-center gap-3">
            <div
              class="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold"
            >
              {{ tenant.tenant.name.charAt(0) }}
            </div>
            <span class="text-blue-600 font-medium">
              {{ tenant.tenant.name }}
            </span>
          </div>

          <span class="text-blue-500 font-bold text-xl">→</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { LoginDataItem } from "@/interfaces/loginInterface";
  const { Toast } = useToast();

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
