<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        refresh_button: true,
        edit_button: detail.edit_button ?? false,
        delete_button: detail.delete_button ?? false,
        back_button: true,
      }"
      backRoute="CourseCategoryList"
      @edit="edit"
      @delete="remove"
      @refresh="getDetail"
      :title="detail.name ?? 'Course Category'"
    />

    <UiDetailLayout :loading="isloading">
      <template #left>
        <UiLabelValueCard label="Name" :value="detail?.name || '-'" />
        <!-- <UiLabelValueCard label="Sort Order" :value="detail?.sort_order ?? '-'" /> -->
        <!-- <UiLabelValueCard label="Active" :value="detail?.is_active ? 'Yes' : 'No'" /> -->
        <UiLabelValueCard
          label="Created At"
          :value="detail?.created_at || '-'"
        />
      </template>
      <template #right>
        <div class="tw-flex tw-flex-col tw-gap-3">
          <div class="tw-flex tw-items-center tw-justify-between">
            <p class="tw-text-gray-700 tw-font-semibold tw-text-sm">
              Courses
              <q-badge
                v-if="courses.length"
                :label="courses.length"
                color="blue-6"
                class="tw-ml-1"
              />
            </p>
          </div>

          <!-- Empty state -->
          <div
            v-if="!isloading && courses.length === 0"
            class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-py-10 tw-gap-2 tw-text-gray-400"
          >
            <p class="tw-text-sm">No courses assigned to this category.</p>
          </div>

          <!-- Course list -->
          <div
            v-for="course in courses"
            :key="course.id"
            class="tw-flex tw-items-center tw-justify-between tw-border tw-border-gray-200 tw-rounded-lg tw-px-4 tw-py-3 tw-cursor-pointer hover:tw-bg-blue-50 tw-transition-colors"
            @click="goToCourse(course.id)"
          >
            <div class="tw-flex tw-flex-col tw-gap-0.5">
              <p class="tw-text-sm tw-font-medium tw-text-gray-800">{{ course.title }}</p>
              <p class="tw-text-xs tw-text-gray-500">{{ course.abbreviation }}</p>
            </div>
            <q-badge
              :color="course.status ? 'positive' : 'negative'"
              :label="course.status ? 'Active' : 'Inactive'"
              class="tw-px-2 tw-py-1"
            />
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

const routePath = 'admin/courses/categories'
const apiUrlPath = 'admin/course-categories'
const storeName = 'courseCategories'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail = ref({}) as any

const courses = computed<any[]>(() =>
  Array.isArray(detail.value?.courses) ? detail.value.courses : []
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
    message: `<p>Are you sure you want to delete <strong>${detail.value?.name ?? 'this category'}</strong>?</p>`,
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

const goToCourse = (id: number) => {
  router.push(`/admin/courses/${id}`)
}

onMounted(() => {
  getDetail()
})
</script>
