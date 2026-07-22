<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      title="Student Speaks"
      :showTableFilter="false"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'


const routePath = 'admin/studentSpeaks'
const apiUrlPath = 'admin/student-speaks'
const storeName = 'studentSpeaks'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
