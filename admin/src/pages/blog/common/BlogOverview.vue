<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard class="tw-col-span-4" label="Title" :value="detail?.title ?? '-'" />
    <UiLabelValueCard
      class="tw-col-span-4"
      label="Short Description"
      :value="detail?.short_description ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-4"
      label="Read Time"
      :value="detail?.read_time ?? '-'"
    />

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-4">
      <p class="tw-text-gray-500">Image</p>
      <div class="tw-flex tw-gap-2" v-if="detail?.upload?.path" @click="showLightbox()">
        <UiImage
          :src="detail.upload.path"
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

    <div class="tw-col-span-4 tw-flex tw-flex-col tw-py-3 tw-gap-1">
      <p class="tw-text-gray-500">Tags</p>
      <div class="tw-flex tw-flex-wrap tw-gap-2" v-if="detail?.tags?.length">
        <q-chip v-for="(tag, i) in detail.tags" :key="i" color="blue-1" text-color="blue-8" size="sm">
          {{ tag }}
        </q-chip>
      </div>
      <div v-else>-</div>
    </div>

    <UiLightBox
      v-model="isLightboxOpen"
      :medias="[{ path: detail?.upload?.path, aggregate_type: 'image' }]"
    />
  </div>

  <div class="tw-flex tw-flex-col tw-gap-1">
    <div class="S1 tw-text-gray-400">Description</div>
    <div v-html="detail?.description ?? '-'"></div>
  </div>

  <div>
    <!-- <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" /> -->
    <!-- <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" /> -->
  </div>
</template>

<script lang="ts" setup>
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
// import ActivityComments from 'src/components/common/ActivityComments.vue'
// import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import UiLightBox from 'src/components/common/UiLightBox.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed, ref } from 'vue'

const storeName = 'blog'
const apiUrlPath = 'admin/blogs'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const isLightboxOpen = ref(false)
const showLightbox = () => {
  isLightboxOpen.value = true
}

const detail: any = computed(() => store.detailData)

// const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

// const refreshTimeline = () => {
//   activityTimelineRef.value?.getActivityTimeline()
// }
</script>

<style lang="scss" scoped></style>
