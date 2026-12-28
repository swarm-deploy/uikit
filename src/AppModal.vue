<script setup lang="ts">
import { useDialog } from './useDialog'

const props = withDefaults(
  defineProps<{
    open: boolean
    labelledby: string
    cardClass?: string | Record<string, boolean> | (string | Record<string, boolean>)[]
    headerClass?: string
    closeClass?: string
    closeLabel: string
    closeDisabled?: boolean
    closeOnEscape?: boolean
    keepMounted?: boolean
    as?: 'div' | 'form'
    busy?: boolean
    initialFocus?: string
  }>(),
  { closeOnEscape: true, as: 'div' },
)

const emit = defineEmits<{ close: []; escape: [event: KeyboardEvent] }>()
const { close, closeButton, dialog, forgetReturnFocus, inactive } = useDialog({
  open: () => props.open,
  labelledby: () => props.labelledby,
  closeDisabled: () => props.closeDisabled ?? false,
  closeOnEscape: () => props.closeOnEscape,
  initialFocus: () => props.initialFocus,
  onClose: () => emit('close'),
  onEscape: (event) => emit('escape', event),
})

defineExpose({ forgetReturnFocus })
</script>

<template>
  <div
    v-if="open || keepMounted"
    class="modal"
    :class="{ hidden: !open }"
    :aria-hidden="!open || inactive"
    :inert="inactive || undefined"
  >
    <div class="modal-overlay" @click="close" />
    <component
      :is="as"
      ref="dialog"
      class="modal-card"
      :class="cardClass"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="labelledby"
      :aria-busy="busy"
      tabindex="-1"
    >
      <div :class="$slots.title ? ['modal-header', headerClass] : 'modal-headerless'">
        <slot name="title" />
        <slot name="actions" />
        <button
          ref="closeButton"
          class="modal-close"
          :class="closeClass"
          type="button"
          :aria-label="closeLabel"
          :disabled="closeDisabled"
          @click="close"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path d="m7 7 10 10M17 7 7 17" />
          </svg>
        </button>
      </div>
      <slot />
    </component>
  </div>
</template>

<style scoped>
.modal-headerless {
  display: contents;
}

.modal {
  position: fixed;
  inset: 0;
  z-index: 40;
}

.modal.hidden {
  display: none;
}

.modal-overlay {
  position: absolute;
  inset: 0;
  background: var(--sd-backdrop, rgb(6 12 18 / 70%));
}

:where(.modal-card) {
  position: relative;
  width: min(900px, 94vw);
  margin: 5vh auto;
  box-sizing: border-box;
  color: var(--sd-text);
  border: 1px solid var(--sd-line);
  border-radius: 10px;
  background: var(--sd-modal, var(--sd-panel));
  padding: 0;
  max-height: 90vh;
  overflow: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 52px;
  border-bottom: 1px solid var(--sd-line);
  padding: 10px 52px 10px 16px;
}

.modal-header :deep(h2) {
  margin: 0;
  font-size: 1rem;
}

.modal-close {
  cursor: pointer;
  position: absolute;
  z-index: 2;
  top: 8px;
  right: 10px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--sd-muted);
  padding: 0;
  transition:
    background-color 150ms ease,
    color 150ms ease,
    opacity 150ms ease;
}

.modal-close svg {
  width: 20px;
  height: 20px;
}

.modal-close:hover {
  transform: none;
  background: var(--sd-hover-strong, var(--sd-hover));
  color: var(--sd-text);
  filter: none;
}

.modal-close:focus-visible {
  outline: 2px solid var(--sd-focus);
  outline-offset: 2px;
}

.modal-close:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

@media (max-width: 650px) {
  :where(.modal-card) {
    width: calc(100vw - 16px);
    max-width: calc(100vw - 16px);
    max-height: calc(100dvh - 16px);
    margin: 8px auto;
  }

  .modal-header {
    min-height: 48px;
    padding: 8px 48px 8px 12px;
  }

  .modal-close {
    top: 6px;
    right: 8px;
  }
}
</style>
