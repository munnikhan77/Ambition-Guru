<template>
  <q-page class="tw-bg-white tw-min-h-full">
    <!-- Top header bar -->
    <div class="tw-flex tw-items-center tw-justify-between tw-px-6 tw-py-4 tw-border-b tw-border-[#f0f0f0]">
      <h5 class="tw-text-[16px] tw-font-semibold tw-text-gray-800">{{ title }}</h5>
      <q-btn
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
              <UiFilePicker v-model="formValues[field.key]" api-path="medias" :multipleSelection="false" aggregateType="image" />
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

            <!-- Social Links Custom Field -->
            <div v-else-if="field.type === 'social_links'" class="tw-flex tw-flex-col tw-gap-2">
              <label class="tw-text-[12px] tw-text-gray-500">{{ field.label }}</label>
              <div v-for="(link, index) in socialLinks" :key="index" class="tw-flex tw-items-center tw-gap-2">
                <q-select
                  v-model="link.platform"
                  :options="socialOptions"
                  emit-value
                  map-options
                  outlined
                  dense
                  class="tw-w-40 settings-input"
                  placeholder="Platform"
                />
                <q-input
                  v-if="link.platform"
                  v-model="link.url"
                  outlined
                  dense
                  placeholder="URL"
                  class="tw-flex-1 settings-input"
                />
                <q-btn flat color="negative" icon="delete" round size="sm" @click="removeSocialLink(index)" />
              </div>
              <div>
                <q-btn outline color="primary" size="sm" label="Add Social Link" icon="add" @click="addSocialLink" />
              </div>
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
import { ref, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'

interface SettingNode {
  id: number
  label: string
  key: string
  type: string
  value: string | null
  group_name: string | null
  sort_order: number
  extra?: any
  media_path?: string | null
  children_recursive?: SettingNode[]
}

const props = defineProps<{
  title: string
  groupKey: string
}>()

const $q = useQuasar()
const formRef = ref()
const saving = ref(false)
const loadingFields = ref(false)
const settingFields = ref<SettingNode[]>([])
const formValues = ref<Record<string, any>>({})
const fileRefs = ref<Record<string, any>>({})
const socialLinks = ref<{ platform: string; url: string }[]>([])

const socialOptions = [
  { label: 'Facebook', value: 'facebook' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'TikTok', value: 'tiktok' },
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Twitter/X', value: 'twitter' },
]

const loadSettings = async () => {
  loadingFields.value = true
  try {
    const res = await api.get('/site/settings/all')
    const allSettings: SettingNode[] = res.data || []
    
    const group = allSettings.find(s => s.group_name === props.groupKey)
    if (group && group.children_recursive) {
      settingFields.value = group.children_recursive

      settingFields.value.forEach(field => {
        if (field.type === 'social_links') {
          socialLinks.value = field.extra || []
        } else if (field.type === 'image') {
          let val = null
          if (field.media_path) {
            val = { id: field.value, aggregate_type: 'image', path: field.media_path }
          }
          formValues.value[field.key] = val || null
        } else if (field.type !== 'category') {
          formValues.value[field.key] = field.value ?? ''
        }
      })
    }
  } catch (e) {
    console.error(e)
  } finally {
    loadingFields.value = false
  }
}

// File handling methods removed since UiFilePicker manages uploads

const addSocialLink = () => {
  socialLinks.value.push({ platform: '', url: '' })
}

const removeSocialLink = (index: number) => {
  socialLinks.value.splice(index, 1)
}

const saveSettings = async () => {
  saving.value = true
  try {
    const payload = settingFields.value.map(field => {
      if (field.type === 'social_links') {
        return { key: field.key, extra: socialLinks.value }
      }
      
      let val = formValues.value[field.key]
      if (field.type === 'image') {
        val = val ? (val.id || val) : null
      }
      
      return { key: field.key, value: val }
    })

    await api.post('/admin/settings/bulk-update', { settings: payload })

    $q.notify({
      type: 'positive',
      message: 'Settings saved successfully',
      position: 'top-right',
    })
  } catch (err) {
    $q.notify({
      type: 'negative',
      message: 'Failed to save settings. Please try again.',
      position: 'top-right',
    })
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  loadSettings()
})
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