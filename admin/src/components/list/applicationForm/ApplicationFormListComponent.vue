<template>
  <div class="tw-p-6">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title=title
      :showTableFilter="false"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from "sociair-quasar-crud/src/templates/UiTable.vue";

const routePath = "admin/application";
const apiUrlPath = "admin/form";
const title = "Application Form";
const storeName = "form";

defineProps({
  filters: {
    default: {}, 
  },
});
</script>

<style lang="scss"></style>
