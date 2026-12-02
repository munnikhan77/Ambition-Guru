<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="$t(`${title}`)"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="add"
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
import { useRouter } from 'vue-router'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import UiChipInput from 'src/components/common/UiChipInput.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'

const router = useRouter()

const routePath = 'admin/blogs'
const apiUrlPath = 'admin/blogs'
const title = 'Blogs'
const storeName = 'blog'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = { tags: [], status: 1 }
})
</script>
