<template>
  <div>
    <div class="flex q-pa-md tw-gap-3 tw-items-center tw-justify-between">
      <div class="flex tw-gap-3 tw-items-center">
        <q-btn
          @click="goBack()"
          color="grey-3"
          unelevated
          class="text-black"
          round
          icon="mdi-arrow-left"
        ></q-btn>
        <h6 class="tw-text-2xl">Edit Course Category</h6>
      </div>
    </div>

    <CreateForm
      @saved="goBack()"
      :route-path="routePath"
      :dynamic-store-name="storeName"
      form-type="edit"
      :api-url="apiUrlPath"
    />
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { api } from 'boot/axios'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const route = useRoute()
const router = useRouter()

const routePath = 'admin/courses/categories'
const apiUrlPath = 'admin/course-categories'
const storeName = 'courseCategories'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const getDetail = () => {
  api.get(`/${apiUrlPath}/${route.params.id}`).then((res: any) => {
    if (res?.data?.data) {
      dStore.formData = { ...res.data.data }
      dStore.formData.is_active = res.data.data.is_active ? 1 : 0
    }
  })
}

onMounted(() => {
  dStore.formData = {}
  getDetail()
})

const goBack = () => {
  router.back()
}
</script>
