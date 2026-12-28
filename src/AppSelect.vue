<script setup lang="ts">
import { computed, ref } from 'vue'
import Select from 'primevue/select'

type Option = { value: string; label: string }

const props = defineProps<{
  options: Option[]
  label: string
  placeholder?: string
  resetOption?: Option
  searchable?: boolean
  searchLabel?: string
  emptyMessage?: string
}>()
const model = defineModel<string>({ required: true })
const search = ref('')
// The reset action stays keyboard-selectable even when no resources match.
const choices = computed(() => props.resetOption
  ? [{ ...props.resetOption, resetSearch: search.value }, ...props.options]
  : props.options)
const selected = computed(() => choices.value.find((option) => option.value === model.value))
</script>
<template>
  <Select
    v-model="model"
    :options="choices"
    option-label="label"
    option-value="value"
    :aria-label="label"
    :placeholder="placeholder"
    :filter="searchable"
    :filter-fields="['label', 'resetSearch']"
    :filter-placeholder="searchLabel"
    :pt="{ pcFilter: { root: { 'aria-label': searchLabel } } }"
    :empty-filter-message="emptyMessage"
    :empty-message="emptyMessage"
    class="sd-select"
    :class="{ chosen: model !== (resetOption?.value ?? '') }"
    overlay-class="sd-popup"
    reset-filter-on-hide
    @filter="search = $event.value"
    @before-hide="search = ''"
  >
    <template #value>
      <span class="value">
        <slot name="icon" />
        <span :title="selected?.label">{{ selected?.label ?? (model || placeholder) }}</span>
      </span>
    </template>
    <template v-if="resetOption && searchable && emptyMessage" #footer="{ options: visible }">
      <div v-if="visible.length === 1" class="no-matches" role="status">{{ emptyMessage }}</div>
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
.no-matches {
  padding: 0.6rem 0.75rem;
  color: var(--sd-muted);
}
.value {
  min-width: 0;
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
