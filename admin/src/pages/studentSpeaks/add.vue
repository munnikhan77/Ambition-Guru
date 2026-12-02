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
        <h6 class="tw-text-2xl">Add {{ title }}</h6>
      </div>
    </div>

    <CreateForm
      @saved="goBack()"
      :route-path="routePath"
      :dynamic-store-name="storeName"
      form-type="add"
      :api-url="apiUrlPath"
    >
    </CreateForm>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted, computed, ref } from 'vue'
import { api } from 'boot/axios'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiChipInput from 'src/components/common/UiChipInput.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'

const router = useRouter()

const routePath = 'admin/studentSpeaksList'
const apiUrlPath = 'admin/student-speaks'
const title = 'Student Speaks'
const storeName = 'course'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const categoryOptions = ref([])

const fetchCategories = async () => {
  try {
    const res = await api.get('/admin/course-categories')
    categoryOptions.value = res?.data?.data ?? []
  } catch (e) {
    categoryOptions.value = []
  }
}

onMounted(() => {
  dStore.formData = { contents: [], status: 1 }
  fetchCategories()
})

// Always returns the contents array (guards against undefined)
const contentsList = computed(() =>
  Array.isArray(dStore.formData.contents) ? dStore.formData.contents : []
)

const addContent = () => {
  if (!Array.isArray(dStore.formData.contents)) {
    dStore.formData.contents = []
  }
  dStore.formData.contents.push({ title: null, description: null })
}

const removeContent = (index) => {
  dStore.formData.contents.splice(index, 1)
}

const goBack = () => {
  router.back()
}
</script>