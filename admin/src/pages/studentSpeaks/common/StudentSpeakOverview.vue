<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-4" label="Student Name" :value="detail?.student_name ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Program" :value="detail?.program ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Video URL" :value="detail?.video_url ?? '-'" />

      <div class="tw-col-span-4 tw-flex tw-flex-col tw-py-3 tw-gap-1">
        <p class="tw-text-gray-500">Status</p>
        <q-badge
          :color="detail?.status ? 'positive' : 'negative'"
          :label="detail?.status ? 'Active' : 'Inactive'"
          class="tw-w-fit tw-px-2 tw-py-1"
        />
      </div>

      <div class="tw-col-span-12">
        <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1">
          <div class="tw-text-gray-500">Description</div>
          <div class="tw-whitespace-pre-line">{{ detail?.description ?? '-' }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const storeName = 'studentSpeak'
const apiUrlPath = 'admin/student-speaks'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)
</script>
