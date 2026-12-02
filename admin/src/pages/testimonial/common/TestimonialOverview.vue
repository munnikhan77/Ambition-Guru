<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-4" label="Student Name" :value="detail.student_name ?? '-'" />
      <UiLabelValueCard
        class="tw-col-span-4"
        label="Student Designation"
        :value="detail.student_designation ?? '-'"
      />
      <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-4">
        <p class="tw-text-gray-500">Image</p>
        <div @click="showImageLightbox" v-if="detail?.upload?.path">
          <UiImage
            :src="detail?.upload?.path"
            class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer"
            :ratio="1 / 1"
          />
        </div>
        <div v-else>-</div>
      </div>

      <div class="tw-col-span-4 tw-flex tw-flex-col tw-py-3 tw-gap-1">
        <p class="tw-text-gray-500">Status</p>
        <q-badge
          :color="detail.status ? 'positive' : 'negative'"
          :label="detail.status ? 'Active' : 'Inactive'"
          class="tw-w-fit tw-px-2 tw-py-1"
        />
      </div>

      <div class="tw-col-span-12">
        <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1">
          <div class="tw-text-gray-500">Testimonial</div>
          <div class="tw-whitespace-pre-line">{{ detail?.testimonial ?? '-' }}</div>
        </div>
      </div>
    </div>
    <!-- <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" /> -->
    <!-- <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" /> -->

    <UiLightBox
      v-model="isImageLightboxOpen"
      :medias="[{ path: detail?.upload?.path, aggregate_type: 'image' }]"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
// import ActivityComments from 'src/components/common/ActivityComments.vue'
// import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import UiLightBox from 'src/components/common/UiLightBox.vue'

const apiUrlPath = '/testimonials'
const storeName = 'testimonial'

const isImageLightboxOpen = ref(false)

const showImageLightbox = () => {
  isImageLightboxOpen.value = true
}

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

// const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const detail: any = computed(() => store.detailData)

// const refreshTimeline = () => {
//   activityTimelineRef.value?.getActivityTimeline()
// }
</script>
