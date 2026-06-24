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


   <UiChipInput
  label="Contents (press Enter or click + to add)"
  :model-value="
    Array.isArray(dStore.formData.contents)
      ? dStore.formData.contents.map(item =>
          typeof item === 'string'
            ? item
            : item.description
        )
      : []
  "
  @update:model-value="
    dStore.formData.contents = $event.map(item => ({
      title: '',
      image: '',
      description: item
    }))
  "
  outlined
/>
    </template>
  </CreateForm>
  </div>

</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiChipInput from 'src/components/common/UiChipInput.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const router = useRouter()

const routePath = 'admin/course'
const apiUrlPath = 'admin/courses'
const title = 'Course'
const storeName = 'course'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

onMounted(() => {
  dStore.formData = {}
})

const goBack = () => {
  router.back()
}
</script>
