<script setup lang="ts">
import { useId } from 'vue'
import Dialog from 'primevue/dialog'
const titleId = useId()
const visible = defineModel<boolean>({ required: true })
defineProps<{ title: string; closeLabel: string }>()
</script>
<template>
  <Dialog
    v-model:visible="visible"
    :aria-labelledby="titleId"
    :close-button-props="{ 'aria-label': closeLabel, severity: 'secondary', text: true, rounded: true }"
    class="sd-dialog"
    modal
    dismissable-mask
    :draggable="false"
    :block-scroll="true"
  >
    <template #header>
      <span :id="titleId" class="p-dialog-title sd-dialog-title" tabindex="-1" autofocus>{{ title }}</span>
    </template>
    <slot />
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </Dialog>
</template>
<style>
.sd-dialog {
  width: min(34rem, calc(100vw - 1.5rem));
  max-height: 90dvh;
  overflow-wrap: anywhere;
  --p-dialog-title-font-size: 1.125rem;
  --p-dialog-header-padding: 1.25rem 1.25rem 1rem;
}
.sd-dialog .p-dialog-footer {
  flex-wrap: wrap;
}
.sd-dialog-title:focus {
  outline: none;
}
</style>
