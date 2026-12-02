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
        <h6 class="tw-text-2xl">Add Course Category</h6>
      </div>
    </div>

    <CreateForm
      @saved="goBack()"
      :route-path="routePath"
      :dynamic-store-name="storeName"
      form-type="add"
      :api-url="apiUrlPath"
    />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const router = useRouter()

const routePath = 'admin/courses/categories'
const apiUrlPath = 'admin/course-categories'
const storeName = 'courseCategories'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

onMounted(() => {
  dStore.formData = { is_active: 1, sort_order: 0 }
})

const goBack = () => {
  router.back()
}
</script>
