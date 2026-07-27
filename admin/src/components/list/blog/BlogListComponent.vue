<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :showTableFilter="false"
      title="Blogs"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'


const routePath = 'admin/blogs'
const apiUrlPath = 'admin/blogs'
const storeName = 'blog'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
