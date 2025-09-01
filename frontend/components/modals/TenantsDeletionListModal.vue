<template>
  <div v-if="tenants.length > 0" class="mt-2">
    <h3 class="text-center mb-4 text-2xl font-semibold text-[#154687]">
      Proceed to delete
    </h3>

    <ul class="flex flex-col gap-3">
      <li
        v-for="tenant in tenants"
        :key="tenant.id"
        class="flex items-center gap-3 border border-blue-400 rounded-xl px-4 py-3 cursor-pointer transition hover:bg-blue-50"
        :class="{ 'bg-blue-100 border-blue-600': selectedTenant === tenant.id }"
        @click="$emit('select', tenant.id)"
      >
        <div
          class="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500 text-white font-semibold"
        >
          {{ tenant.name.charAt(0).toUpperCase() }}
        </div>

        <span class="text-[#154687] font-medium">
          {{ tenant.name }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    tenants: any[];
    selectedTenant?: string | null;
  }>();

  defineEmits(["select"]);
</script>
