<script setup lang="ts">
import AppMultiSelect, { type AppSelectOption } from './AppMultiSelect.vue'

const props = defineProps<{
  options: AppSelectOption<string>[]
  label: string
  locale?: string
  placeholder?: string
  resetOption?: AppSelectOption<string>
  searchable?: boolean
  searchLabel?: string
  emptyMessage?: string
}>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <AppMultiSelect v-model="model" v-bind="props" :multiple="false" :search-placeholder="searchLabel">
    <template v-if="$slots.icon" #icon><slot name="icon" /></template>
  </AppMultiSelect>
</template>
