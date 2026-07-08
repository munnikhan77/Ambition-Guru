<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-4" label="Title" :value="detail.title ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Abbreviation" :value="detail.abbreviation ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="University" :value="detail.university ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Degree Level" :value="detail.degree_level ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Duration (Years)" :value="detail.duration_year ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Semesters Count" :value="detail.semesters_count ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Field" :value="detail.field ?? '-'" />

      <div class="tw-col-span-4 tw-flex tw-flex-col tw-py-3 tw-gap-1">
        <p class="tw-text-gray-500">Status</p>
        <q-badge
          :color="detail.status ? 'positive' : 'negative'"
          :label="detail.status ? 'Active' : 'Inactive'"
          class="tw-w-fit tw-px-2 tw-py-1"
        />
      </div>
    </div>

    <div v-if="jsonList(detail.skills_gained).length" class="tw-flex tw-flex-col tw-gap-2">
      <p class="tw-text-gray-500 tw-font-medium">Skills Gained</p>
      <div class="tw-flex tw-flex-wrap tw-gap-2">
        <q-chip
          v-for="(item, i) in jsonList(detail.skills_gained)"
          :key="i"
          color="blue-1"
          text-color="blue-8"
          size="sm"
        >{{ item }}</q-chip>
      </div>
    </div>

    <div v-if="jsonList(detail.career_opportunities).length" class="tw-flex tw-flex-col tw-gap-2">
      <p class="tw-text-gray-500 tw-font-medium">Career Opportunities</p>
      <div class="tw-flex tw-flex-wrap tw-gap-2">
        <q-chip
          v-for="(item, i) in jsonList(detail.career_opportunities)"
          :key="i"
          color="green-1"
          text-color="green-8"
          size="sm"
        >{{ item }}</q-chip>
      </div>
    </div>

    <div v-if="jsonList(detail.learning_approach).length" class="tw-flex tw-flex-col tw-gap-2">
      <p class="tw-text-gray-500 tw-font-medium">Learning Approach</p>
      <ul class="tw-list-disc tw-pl-5 tw-text-gray-700 tw-text-sm tw-space-y-1">
        <li v-for="(item, i) in jsonList(detail.learning_approach)" :key="i">{{ item }}</li>
      </ul>
    </div>

    <div v-if="jsonList(detail.industry_demand).length" class="tw-flex tw-flex-col tw-gap-2">
      <p class="tw-text-gray-500 tw-font-medium">Industry Demand</p>
      <ul class="tw-list-disc tw-pl-5 tw-text-gray-700 tw-text-sm tw-space-y-1">
        <li v-for="(item, i) in jsonList(detail.industry_demand)" :key="i">{{ item }}</li>
      </ul>
    </div>

    <div v-if="contentsList.length" class="tw-flex tw-flex-col tw-gap-3">
      <p class="tw-text-gray-500 tw-font-medium">Contents</p>
      <div
        v-for="(item, i) in contentsList"
        :key="i"
        class="tw-flex tw-gap-3 tw-items-start tw-border tw-border-gray-200 tw-rounded tw-p-3"
      >
        <div v-if="item.media?.path" @click="openContentLightbox(i)">
          <UiImage :src="item.media.path" class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer" :ratio="1 / 1" />
        </div>
        <div class="tw-flex tw-flex-col tw-gap-1">
          <p class="tw-font-medium tw-text-gray-800 tw-text-sm">{{ item.title }}</p>
          <p class="tw-text-gray-600 tw-text-sm">{{ item.description }}</p>
        </div>
      </div>
    </div>

    <UiLightBox
      v-if="activeContentIndex !== null"
      v-model="isContentLightboxOpen"
      :medias="[{ path: contentsList[activeContentIndex]?.media?.path, aggregate_type: 'image' }]"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import UiLightBox from 'src/components/common/UiLightBox.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const storeName = 'course'
const apiUrlPath = 'admin/courses'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)

const isContentLightboxOpen = ref(false)
const activeContentIndex = ref<number | null>(null)

const openContentLightbox = (index: number | string) => {
  activeContentIndex.value = Number(index)
  isContentLightboxOpen.value = true
}

const contentsList = computed(() =>
  Array.isArray(detail.value?.contents) ? detail.value.contents : []
)

const jsonList = (value: any): string[] => {
  if (!value) return []
  if (Array.isArray(value)) return value.filter(Boolean)
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value)
      return Array.isArray(parsed) ? parsed.filter(Boolean) : []
    } catch {
      return [value]
    }
  }
  return []
}
</script>
