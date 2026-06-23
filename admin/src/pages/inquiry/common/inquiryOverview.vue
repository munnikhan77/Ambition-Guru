<template>
  <div :class="field?.field_type === 'textarea' ?  'tw-col-span-12' : 'tw-col-span-3'" v-for="field in fields" :key="field?.id" >
    <UiLabelValueCard  :label="field?.name" :value="field?.value" v-if="!field?.field_type?.includes('upload')"/>
<!--    <div v-else>-->
<!--      <div >{{field?.name}}</div>-->
<!--      <UiImage src="field" />-->
<!--    </div>-->
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from 'boot/axios'

import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'

import type { DynamicFormField } from 'src/interfaces/setup/dynamic-form.interface'
// import UiImage from 'components/common/UiImage.vue'

interface ExtendedDynamicFormField extends DynamicFormField {
  value: any
}

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  moduleName: {
    type: String,
    required: true,
  },
})

const apiUrl = 'admin/module-form-fields'


const fields = ref<ExtendedDynamicFormField[]>()

const getFields = async () => {
  const filters = JSON.stringify({ module: props.moduleName })
  const queryParams = new URLSearchParams()
  queryParams.set('filters', filters)
  queryParams.set('descending', 'false')

  queryParams.set('sortBy', 'display_order')
  try {
    const res = await api.get(`${apiUrl}?${queryParams}`)

    console.log('Fetched fields from API:', res.data.data)
    console.log('Props data:', props.data)

    if (res.data.data) {
      const updatedFields = res.data.data.map((field: DynamicFormField) => {
        const slug = field?.slug
        const value = props.data?.[slug]

        return {
          ...field,
          value,
        }
      })

      fields.value = updatedFields.filter(
        (field: ExtendedDynamicFormField) => field.value !== undefined && field.value !== null,
      )

      console.log('Mapped fields:', fields.value)
    }
  } catch (err) {
    console.error('API error:', err)
  }
}
onMounted(()=>{
  getFields();
})
</script>
<style scoped lang="scss">

</style>
