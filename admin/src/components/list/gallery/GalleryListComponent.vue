<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      title="Galleries"
      :showTableFilter="false"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'admin/galleries'
const apiUrlPath = 'admin/galleries'
const storeName = 'gallery'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>








