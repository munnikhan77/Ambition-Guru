<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="(dStore.formData.student_name)"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="edit"
    :api-url="apiUrlPath"
  >
    <template #tags>
      <UiChipInput
        label="Tags (press Enter or click + to add)"
        :model-value="Array.isArray(dStore.formData.tags) ? dStore.formData.tags : []"
        @update:model-value="dStore.formData.tags = $event"
        outlined
      />
    </template>
  </CreateForm>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { api } from 'boot/axios'
import { useRoute, useRouter } from 'vue-router'

import UiChipInput from 'src/components/common/UiChipInput.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const route = useRoute()
const router = useRouter()

const routePath = 'admin/studentSpeaks'
const apiUrlPath = 'admin/student-speaks'
const title = 'Blogs'
const storeName = 'blog'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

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
  dStore.formData = data
  dStore.formData.status = data.status ? 1 : 0
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
  getDetail()
})
</script>
