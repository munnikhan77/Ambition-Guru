<template>
  <q-page class="tw-bg-white tw-min-h-full">
    <!-- Top header bar -->
    <div class="tw-flex tw-items-center tw-justify-between tw-px-6 tw-py-4 tw-border-b tw-border-[#f0f0f0]">
      <h5 class="tw-text-[16px] tw-font-semibold tw-text-gray-800">Settings</h5>
      <q-btn
        id="settings-save-btn"
        unelevated
        color="primary"
        label="Save changes"
        :loading="saving"
        @click="saveSettings"
        class="tw-text-[13px]"
        style="border-radius: 6px; padding: 6px 16px"
      />
    </div>

    <!-- Form content -->
    <div class="tw-px-6 tw-py-4" v-if="settingFields.length > 0">
      <q-form ref="formRef" @submit.prevent="saveSettings">
        <div class="tw-flex tw-flex-col tw-gap-4">
          <template v-for="field in settingFields" :key="field.id">
            <!-- Section label / category -->
            <div v-if="field.type === 'category'" class="tw-mt-2">
              <p class="tw-text-[13px] tw-font-semibold tw-text-gray-700 tw-mb-1">{{ field.label }}</p>
              <q-separator />
            </div>

            <!-- Image field -->
            <div v-else-if="field.type === 'image'" class="tw-flex tw-flex-col tw-gap-1">
              <label class="tw-text-[12px] tw-text-gray-500">{{ field.label }}</label>
              <div class="tw-flex tw-items-center tw-gap-3">
                <q-img
                  v-if="formValues[field.key]"
                  :src="formValues[field.key]"
                  width="80px"
                  height="60px"
                  fit="cover"
                  class="tw-rounded tw-border tw-border-gray-200"
                />
                <q-btn
                  outline
                  color="primary"
                  size="sm"
                  :label="formValues[field.key] ? 'Change Image' : 'Choose Image'"
                  icon="image"
                  @click="openImagePicker(field)"
                />
                <input
                  type="file"
                  :ref="(el) => setFileRef(field.key, el)"
                  accept="image/*"
                  class="tw-hidden"
                  @change="handleFileChange(field, $event)"
                />
              </div>
            </div>

            <!-- Textarea field -->
            <div v-else-if="field.type === 'textarea'" class="tw-flex tw-flex-col tw-gap-1">
              <label class="tw-text-[12px] tw-text-gray-500">{{ field.label }}</label>
              <q-input
                outlined
                dense
                type="textarea"
                v-model="formValues[field.key]"
                :placeholder="field.label"
                rows="3"
                class="settings-input"
              />
            </div>

            <!-- Boolean field -->
            <div v-else-if="field.type === 'boolean'" class="tw-flex tw-items-center tw-gap-3">
              <q-toggle v-model="formValues[field.key]" :true-value="'1'" :false-value="'0'" />
              <label class="tw-text-[12px] tw-text-gray-600">{{ field.label }}</label>
            </div>

            <!-- Default: text field -->
            <div v-else class="tw-flex tw-flex-col tw-gap-1">
              <label class="tw-text-[12px] tw-text-gray-500">{{ field.label }}</label>
              <q-input
                outlined
                dense
                v-model="formValues[field.key]"
                :placeholder="field.label"
                class="settings-input"
              />
            </div>
          </template>
        </div>
      </q-form>
    </div>

    <!-- Empty / loading -->
    <div v-else-if="loadingFields" class="tw-flex tw-justify-center tw-py-12">
      <q-spinner color="primary" size="32px" />
    </div>

    <div
      v-else
      class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-py-12 tw-text-gray-400"
    >
      <p class="tw-text-sm">No fields found for this setting.</p>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'

interface SettingNode {
  id: number
  label: string
  key: string
  type: string
  value: string | null
  group_name: string | null
  sort_order: number
  children_recursive?: SettingNode[]
}

const props = defineProps<{
  setting: SettingNode
  module: SettingNode | null
}>()

const emit = defineEmits<{
  (e: 'saved'): void
}>()

const $q = useQuasar()
const formRef = ref()
const saving = ref(false)
const loadingFields = ref(false)
const settingFields = ref<SettingNode[]>([])
const formValues = ref<Record<string, any>>({})
const fileRefs = ref<Record<string, any>>({})

// Flatten children_recursive including the current setting's own children
const flattenFields = (node: SettingNode): SettingNode[] => {
  const result: SettingNode[] = []
  if (node.children_recursive?.length) {
    node.children_recursive.forEach((child) => {
      result.push(child)
      if (child.children_recursive?.length) {
        result.push(...flattenFields(child))
      }
    })
  }
  return result
}

const loadFields = async () => {
  if (!props.setting) return
  loadingFields.value = true
  formValues.value = {}
  settingFields.value = []

  try {
    // Use already-loaded children from the tree (passed via prop)
    if (props.setting.children_recursive?.length) {
      settingFields.value = props.setting.children_recursive
    } else {
      // Leaf node: it's a direct setting field (text, textarea, image, boolean)
      settingFields.value = [props.setting]
    }

    // Prefill form values from existing values in tree
    settingFields.value.forEach((field: SettingNode) => {
      if (field.type !== 'category') {
        formValues.value[field.key] = field.value ?? ''
      }
    })

    // If any field still has no value, try fetching fresh data from API
    const missingValues = settingFields.value.filter(
      (f: SettingNode) => f.type !== 'category' && f.value === null
    )
    if (missingValues.length > 0) {
      try {
        const res = await api.get(`/admin/settings/${props.setting.id}`)
        const freshData = res.data?.data || res.data
        if (freshData?.children_recursive?.length) {
          freshData.children_recursive.forEach((field: SettingNode) => {
            if (field.type !== 'category') {
              formValues.value[field.key] = field.value ?? formValues.value[field.key] ?? ''
            }
          })
        }
      } catch (_) {
        // Ignore, use what we already have
      }
    }
  } finally {
    loadingFields.value = false
  }
}

const setFileRef = (key: string, el: any) => {
  if (el) fileRefs.value[key] = el
}

const openImagePicker = (field: SettingNode) => {
  fileRefs.value[field.key]?.click()
}

const handleFileChange = (field: SettingNode, event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    formValues.value[field.key] = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

const saveSettings = async () => {
  saving.value = true
  try {
    // Build payload: array of { key, value } pairs
    const payload = Object.entries(formValues.value).map(([key, value]) => ({
      key,
      value,
    }))

    await api.post('/admin/settings/bulk-update', { settings: payload })

    $q.notify({
      type: 'positive',
      message: 'Settings saved successfully',
      position: 'top-right',
    })
    emit('saved')
  } catch (err: any) {
    // Fallback: update each setting individually by key
    try {
      const updates = Object.entries(formValues.value).map(([key, value]) =>
        api.post(`/admin/settings/update-by-key`, { key, value })
      )
      await Promise.allSettled(updates)
      $q.notify({
        type: 'positive',
        message: 'Settings saved successfully',
        position: 'top-right',
      })
      emit('saved')
    } catch (fallbackErr) {
      $q.notify({
        type: 'negative',
        message: 'Failed to save settings. Please try again.',
        position: 'top-right',
      })
    }
  } finally {
    saving.value = false
  }
}

watch(
  () => props.setting,
  () => {
    loadFields()
  },
  { immediate: true }
)
</script>

<style scoped>
.settings-input :deep(.q-field__control) {
  background-color: #ffffff;
}
.settings-input :deep(.q-field__control:before),
.settings-input :deep(.q-field--outlined .q-field__control:before) {
  border: 1px solid #deeafb;
}
</style>
