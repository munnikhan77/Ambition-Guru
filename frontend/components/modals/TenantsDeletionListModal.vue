<template>
  <div v-if="tenants.length > 0" class="mt-2">
    <h3 class="text-center mb-4 text-2xl font-semibold text-[#154687]">
      Proceed to delete
    </h3>

    <div class="max-h-[35vh] overflow-y-auto rounded-lg">
      <ul class="flex flex-col gap-3 p-2">
        <li
          v-for="tenant in tenants"
          :key="tenant.id"
          class="flex items-center justify-between gap-3 border border-[#deeafb] rounded-xl px-4 py-3 cursor-pointer hover:bg-[#f0f8fe] transition-colors"
          :class="{
            'bg-blue-100 border-blue-600': selectedTenant === tenant.id,
          }"
          @click="$emit('select', tenant.id)"
        >
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center bg-[#154687] text-white font-semibold"
            >
              {{ tenant.name.charAt(0).toUpperCase() }}
            </div>

            <span class="text-[#154687] font-medium">
              {{ tenant.name }}
            </span>
          </div>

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
</template>

<script setup lang="ts">
  import { CircleArrowRight02Icon } from "@hugeicons-pro/core-stroke-rounded";
  import { HugeiconsIcon } from "@hugeicons/vue";

  defineProps<{
    tenants: any[];
    selectedTenant?: string | null;
  }>();

  defineEmits(["select"]);
</script>
