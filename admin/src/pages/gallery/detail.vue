<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        refresh_button: true,
        edit_button: detail.edit_button ?? false,
        delete_button: detail.delete_button ?? false,
        back_button: true,
      }"
      backRoute="GalleriesList"
      @edit="edit"
      @delete="remove"
      @refresh="getDetail"
      :title="detail.title ?? 'Gallery'"
    />

    <UiDetailLayout :loading="isloading">
      <template #left>
        <UiLabelValueCard label="Title" :value="detail?.title || '-'" />
        <UiLabelValueCard
          label="Created At"
          :value="detail?.created_at || '-'"
        />
      </template>
      <template #right>
        <div class="tw-flex tw-flex-col tw-gap-3">
          <div class="tw-flex tw-items-center tw-justify-between">
            <p class="tw-text-gray-700 tw-font-semibold tw-text-sm">
              Images
              <q-badge
                v-if="images.length"
                :label="images.length"
                color="blue-6"
                class="tw-ml-1"
              />
            </p>
          </div>

          <!-- Empty state -->
          <div
            v-if="!isloading && images.length === 0"
            class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-py-10 tw-gap-2 tw-text-gray-400"
          >
            <p class="tw-text-sm">No images uploaded for this gallery yet.</p>
          </div>

          <!-- Image grid -->
          <div
            v-else
            class="tw-grid tw-grid-cols-2 md:tw-grid-cols-3 lg:tw-grid-cols-4 tw-gap-3"
          >
            <a
              v-for="image in images"
              :key="image.id"
              :href="image.path"
              target="_blank"
              rel="noopener"
              class="tw-block tw-aspect-square tw-rounded-lg tw-overflow-hidden tw-border tw-border-gray-200"
            >
              <img
                :src="image.path"
                :alt="image.filename"
                class="tw-w-full tw-h-full tw-object-cover"
              />
            </a>
          </div>
        </div>
      </template>
    </UiDetailLayout>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'

import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiDetailLayout from 'sociair-quasar-crud/src/templates/UiDetailLayout.vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const isloading = ref(false)

const routePath = 'admin/galleries'
const apiUrlPath = 'admin/galleries'
const storeName = 'gallery'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail = ref({}) as any

const images = computed<any[]>(() =>
  Array.isArray(detail.value?.images) ? detail.value.images : []
)

const getDetail = () => {
  isloading.value = true
  api
    .get(`/${apiUrlPath}/${route.params.id}`)
    .then((res: any) => {
      detail.value = res.data.data
      store.detailData = res.data.data
    })
    .finally(() => {
      isloading.value = false
    })
}

const remove = () => {
  $q.dialog({
    title: 'Confirm',
    message: `<p>Are you sure you want to delete <strong>${detail.value?.title ?? 'this gallery'}</strong>?</p>`,
    html: true,
    cancel: true,
    persistent: true,
  }).onOk(() => {
    api
      .post(`/${apiUrlPath}/delete`, { delete_rows: [route.params.id] })
      .then(() => router.push(`/${routePath}`))
  })
}

const edit = () => {
  router.push(`/${routePath}/${route.params.id}/edit`)
}

onMounted(() => {
  getDetail()
})
</script>
