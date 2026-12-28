<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
defineProps<{ label: string }>()
const model = defineModel<string>({ required: true })
const field = ref<{ $el: HTMLInputElement }>()
defineExpose({ focus: () => field.value?.$el.focus() })
</script>
<template>
  <label class="sd-search"
    ><slot name="icon" /><InputText
      ref="field"
      v-model="model"
      type="search"
      :placeholder="label"
      :aria-label="label" /><slot v-if="!model" name="hint"
  /></label>
</template>
<style scoped>
.sd-search {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
  color: var(--sd-muted);
}
.sd-search input {
  font: inherit;
  font-size: 0.875rem;
  padding-inline: 2.4rem 0.8rem;
  width: 100%;
  min-width: 0;
  height: var(--sd-h);
}
.sd-search :deep(svg) {
  position: absolute;
  left: 0.8rem;
  pointer-events: none;
}
.sd-search :deep(kbd) {
  position: absolute;
  right: 0.6rem;
  pointer-events: none;
}
@media (pointer: coarse) {
  .sd-search input {
    font-size: 1rem;
  }
}
</style>
