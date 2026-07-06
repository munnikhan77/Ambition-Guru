<template>
  <!-- Image field -->
  <div v-if="field.type === 'image'" class="tw-flex tw-flex-col tw-gap-1">
    <label class="tw-text-[12px] tw-text-gray-500">{{ field.label }}</label>
    <div class="tw-flex tw-items-center tw-gap-3">
      <q-img
        v-if="model"
        :src="model"
        width="80px"
        height="60px"
        fit="cover"
        class="tw-rounded tw-border tw-border-gray-200"
      />
      <q-btn
        outline
        color="primary"
        size="sm"
        :label="model ? 'Change Image' : 'Choose Image'"
        icon="image"
        @click="triggerFilePick"
      />
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="tw-hidden"
        @change="handleFile"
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
      :model-value="model"
      @update:model-value="emit('update:modelValue', $event)"
      :placeholder="field.label"
      rows="3"
      class="settings-input"
    />
  </div>

  <!-- Boolean toggle -->
  <div v-else-if="field.type === 'boolean'" class="tw-flex tw-items-center tw-gap-3">
    <q-toggle
      :model-value="model === '1' || model === true"
      @update:model-value="emit('update:modelValue', $event ? '1' : '0')"
    />
    <label class="tw-text-[12px] tw-text-gray-600">{{ field.label }}</label>
  </div>

  <!-- Category heading (section divider) -->
  <div v-else-if="field.type === 'category'" class="tw-mt-2">
    <p class="tw-text-[13px] tw-font-semibold tw-text-gray-700 tw-mb-1">{{ field.label }}</p>
    <q-separator />
  </div>

  <!-- Default: text input -->
  <div v-else class="tw-flex tw-flex-col tw-gap-1">
    <label class="tw-text-[12px] tw-text-gray-500">{{ field.label }}</label>
    <q-input
      outlined
      dense
      :model-value="model"
      @update:model-value="emit('update:modelValue', $event)"
      :placeholder="field.label"
      class="settings-input"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  field: { id: number; key: string; label: string; type: string; value?: string | null }
  modelValue: any
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: any): void
}>()

const model = computed(() => props.modelValue)
const fileInput = ref<HTMLInputElement | null>(null)

const triggerFilePick = () => {
  fileInput.value?.click()
}

const handleFile = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    emit('update:modelValue', e.target?.result as string)
  }
  reader.readAsDataURL(file)
}

import { computed } from 'vue'
</script>

<style scoped>
.settings-input :deep(.q-field__control) {
  background-color: #ffffff;
}
.settings-input :deep(.q-field--outlined .q-field__control:before) {
  border: 1px solid #deeafb;
}
</style>
