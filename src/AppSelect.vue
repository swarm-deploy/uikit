<script setup lang="ts">
import Select from 'primevue/select'
defineProps<{
  options: { value: string; label: string }[]
  label: string
  placeholder: string
  searchable?: boolean
  searchLabel?: string
  emptyMessage?: string
}>()
const model = defineModel<string>({ required: true })
</script>
<template>
  <Select
    v-model="model"
    :options="options"
    option-label="label"
    option-value="value"
    :aria-label="label"
    :placeholder="placeholder"
    :filter="searchable"
    :filter-placeholder="searchLabel"
    :pt="{ pcFilter: { root: { 'aria-label': searchLabel } } }"
    :empty-filter-message="emptyMessage"
    class="sd-select"
    :class="{ chosen: model }"
    overlay-class="sd-popup"
    reset-filter-on-hide
  >
    <template #value>
      <span class="value"
        ><slot name="icon" /><span>{{
          options.find((o) => o.value === model)?.label ?? placeholder
        }}</span></span
      >
    </template>
  </Select>
</template>
<style scoped>
.sd-select {
  width: 100%;
  min-width: 0;
  height: var(--sd-h);
  border-color: var(--sd-border);
  background: var(--sd-field);
  box-shadow: none;
  align-items: center;
  font-size: 0.875rem;
}
.sd-select:hover {
  border-color: var(--sd-border-hover);
}
.sd-select:focus-within,
.sd-select.chosen {
  border-color: var(--sd-focus);
}
.value {
  display: flex;
  align-items: center;
  gap: 0.62rem;
  color: var(--sd-text);
  font-size: 0.875rem;
}
.value :deep(svg) {
  color: var(--sd-muted);
  flex-shrink: 0;
}
.value > span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
