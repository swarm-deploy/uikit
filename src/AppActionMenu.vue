<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{ label: string; triggerText?: string; disabled?: boolean }>()

const menu = ref<HTMLDetailsElement | null>(null)
const trigger = ref<HTMLElement | null>(null)
const open = ref(false)

// A dialog opened by an action must restore focus to the visible trigger, not a hidden item.
function close(restoreFocus = true): void {
  if (menu.value) menu.value.open = false
  open.value = false
  if (restoreFocus) trigger.value?.focus()
}

function handleDocumentClick(event: MouseEvent): void {
  if (menu.value && !menu.value.contains(event.target as Node)) close(false)
}

function handleToggle(event: Event): void {
  open.value = (event.currentTarget as HTMLDetailsElement).open
}

function handleEscape(): void {
  if (menu.value?.open) close()
}

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) close(false)
  },
)
onMounted(() => document.addEventListener('click', handleDocumentClick, true))
onBeforeUnmount(() => document.removeEventListener('click', handleDocumentClick, true))

defineExpose({ close })
</script>

<template>
  <details ref="menu" class="app-action-menu" @toggle="handleToggle" @keydown.esc.stop.prevent="handleEscape">
    <summary
      ref="trigger"
      class="app-action-menu-trigger"
      :class="{ 'app-action-menu-trigger--text': triggerText }"
      :aria-label="label"
      :title="label"
      :aria-haspopup="triggerText ? undefined : 'menu'"
      :aria-disabled="disabled || undefined"
      :aria-expanded="open"
      @click="disabled && $event.preventDefault()"
    >
      <template v-if="triggerText">{{ triggerText }} <span aria-hidden="true">▾</span></template
      ><template v-else>⋯</template>
    </summary>
    <div class="app-action-menu-items">
      <slot :close="close" />
    </div>
  </details>
</template>

<style scoped>
.app-action-menu {
  position: relative;
}
.app-action-menu-trigger {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--sd-border);
  border-radius: 8px;
  background: var(--sd-control);
  color: var(--sd-text);
  cursor: pointer;
  list-style: none;
}
.app-action-menu-trigger::-webkit-details-marker {
  display: none;
}
.app-action-menu-trigger--text {
  display: inline-flex;
  justify-content: center;
  gap: 7px;
  width: auto;
  padding: 0 11px;
  font-size: 0.85rem;
  font-weight: 700;
}
.app-action-menu-trigger[aria-disabled='true'] {
  opacity: 0.65;
  cursor: not-allowed;
}
.app-action-menu-trigger:focus-visible {
  outline: 2px solid var(--sd-focus);
  outline-offset: 2px;
}
.app-action-menu-items {
  position: absolute;
  z-index: 5;
  top: calc(100% + 6px);
  right: 0;
  display: grid;
  width: max-content;
  min-width: 150px;
  padding: 4px;
  border: 1px solid var(--sd-border);
  border-radius: 8px;
  background: var(--sd-shell);
}
.app-action-menu-items :deep(button) {
  display: flex;
  align-items: center;
  min-height: 32px;
  padding: 6px 8px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  box-shadow: none;
  color: var(--sd-text);
  font: inherit;
  font-size: 0.8rem;
  text-align: left;
}
.app-action-menu-items :deep(button:hover) {
  background: var(--sd-hover);
  transform: none;
  filter: none;
}
.app-action-menu-items :deep(button:focus-visible) {
  outline: 2px solid var(--sd-focus);
  outline-offset: -2px;
}
</style>
