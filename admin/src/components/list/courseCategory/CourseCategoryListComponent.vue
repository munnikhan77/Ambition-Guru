<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="'Course Categories'"
      :showTableFilter="false"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'admin/courses/categories'
const apiUrlPath = 'admin/course-categories'
const storeName = 'courseCategories'

defineProps({
  filters: {
    default: {},
  },
})
</script>
