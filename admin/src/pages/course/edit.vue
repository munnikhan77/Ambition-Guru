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
      <h6 class="tw-text-2xl">Courses</h6>
    </div>
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="edit"
    :api-url="apiUrlPath"
  >
    <template #category_id>
      <q-select
        v-model="dStore.formData.category_id"
        :options="categoryOptions"
        option-value="id"
        option-label="name"
        emit-value
        map-options
        label="Category"
        outlined
        dense
        clearable
        class="tw-w-full"
      />
    </template>

    <template #skills_gained>
      <UiChipInput
        label="Skills Gained (press Enter or click + to add)"
        :model-value="Array.isArray(dStore.formData.skills_gained) ? dStore.formData.skills_gained : []"
        @update:model-value="dStore.formData.skills_gained = $event"
        outlined
      />
    </template>

    <template #career_opportunities>
      <UiChipInput
        label="Career Opportunities (press Enter or click + to add)"
        :model-value="Array.isArray(dStore.formData.career_opportunities) ? dStore.formData.career_opportunities : []"
        @update:model-value="dStore.formData.career_opportunities = $event"
        outlined
      />
    </template>

    <template #learning_approach>
      <UiChipInput
        label="Learning Approach (press Enter or click + to add)"
        :model-value="Array.isArray(dStore.formData.learning_approach) ? dStore.formData.learning_approach : []"
        @update:model-value="dStore.formData.learning_approach = $event"
        outlined
      />
    </template>

    <template #industry_demand>
      <UiChipInput
        label="Industry Demand (press Enter or click + to add)"
        :model-value="Array.isArray(dStore.formData.industry_demand) ? dStore.formData.industry_demand : []"
        @update:model-value="dStore.formData.industry_demand = $event"
        outlined
      />
    </template>


      <template #contents>
        <div class="tw-flex tw-flex-col tw-gap-3">
          <!-- <q-input
            v-if="contentsList.length === 0"
            label="Contents"
            outlined
            readonly
          /> -->

          <div
            v-for="(item, index) in contentsList"
            :key="index"
            class="tw-flex tw-gap-3 tw-items-start"
          >
            <q-input
              v-model="item.title"
              label="Title"
              outlined
              dense
              class="tw-flex-1"
            />
            <q-input
              v-model="item.description"
              label="Description"
              outlined
              dense
              type="textarea"
              autogrow
              class="tw-flex-1"
            />
            <div>
            <UiFilePicker v-model="item.media" api-path="master/medias" :multipleSelection="false" />
            </div>
            <q-btn
              @click="removeContent(index)"
              color="negative"
              unelevated
              round
              dense
              icon="mdi-delete"
              class="tw-mt-1"
            />
          </div>

          <div v-if="contentsList.length < 2">
            <q-btn
              @click="addContent"
              color="primary"
              unelevated
              icon="mdi-plus"
              label="Add Content"
            />
          </div>
        </div>
      </template>
  </CreateForm>
</div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { onMounted , computed, ref } from 'vue'
import { api } from 'boot/axios'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiChipInput from 'src/components/common/UiChipInput.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'

const route = useRoute()
const router = useRouter()

const routePath = 'admin/courses'
const apiUrlPath = 'admin/courses'
const title = 'Course'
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

const getDetail = () => {
  api.get(`/${apiUrlPath}/${route.params.id}`).then((res: any) => {
    if (res?.data?.data) {
      processEdit(res?.data?.data)
    } else {
      console.log('Invalid response format')
    }
  })
}

const processEdit = (data: any) => {
  // Ensure array fields are always arrays for UiChipInput
  const arrayFields = ['skills_gained', 'career_opportunities', 'learning_approach', 'industry_demand', 'contents']
  arrayFields.forEach((field) => {
    if (!Array.isArray(data[field])) {
      try {
        data[field] = data[field] ? JSON.parse(data[field]) : []
      } catch {
        data[field] = []
      }
    }
  })
  dStore.formData = {  ...data }
  dStore.formData.status = data.status ? 1 : 0
}

onMounted(() => {
  dStore.formData = {}
  getDetail()
  fetchCategories()
})

const goBack = () => {
  router.back()
}

const contentsList = computed(() =>
  Array.isArray(dStore.formData.contents) ? dStore.formData.contents : []
)
const removeContent = (index) => {
  dStore.formData.contents.splice(index, 1)
}

const addContent = () => {
  if (!Array.isArray(dStore.formData.contents)) {
    dStore.formData.contents = []
  }
  dStore.formData.contents.push({ title: null, description: null })
}
</script>
