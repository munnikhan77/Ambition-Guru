<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-4" label="Full Name" :value="detail.full_name ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Email" :value="detail.email ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Phone Number" :value="detail.phone_number ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Course" :value="detail.course?.abbreviation ?? detail.abbreviation ?? '-'" />

      <div class="tw-col-span-4 tw-flex tw-flex-col tw-py-3 tw-gap-1">
        <p class="tw-text-gray-500">Status</p>
        <q-badge
          :color="detail.status ? 'positive' : 'negative'"
          :label="detail.status ? 'Active' : 'Inactive'"
          class="tw-w-fit tw-px-2 tw-py-1"
        />
      </div>

      <div v-if="detail.message" class="tw-col-span-12 tw-flex tw-flex-col tw-py-3 tw-gap-1">
        <p class="tw-text-gray-500">Message</p>
        <p class="tw-text-gray-800 tw-text-sm tw-whitespace-pre-wrap">{{ detail.message }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const storeName = 'inquiry'
const apiUrlPath = 'admin/inquiries'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)
</script>

<style scoped lang="scss">
</style>
