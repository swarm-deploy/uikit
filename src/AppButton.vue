<script setup lang="ts">
import type { Component } from 'vue'
import Button from 'primevue/button'
withDefaults(
  defineProps<{
    as?: string | Component
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    compact?: boolean
    iconOnly?: boolean
    type?: 'button' | 'submit' | 'reset'
    loading?: boolean
  }>(),
  { as: 'button', variant: 'primary', type: 'button' },
)
</script>
<template>
  <Button
    :as="as"
    :type="as === 'button' ? type : undefined"
    :loading="loading"
    class="sd-button sd-focus"
    :class="['sd-' + variant, { compact, square: iconOnly }]"
    ><slot
  /></Button>
</template>
<style scoped>
.sd-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: var(--sd-h);
  padding: 0 0.85rem;
  flex-shrink: 0;
  border-radius: var(--sd-radius);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 550;
  line-height: 1.25;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  color: var(--sd-text);
  border: 1px solid var(--sd-border);
  background: var(--sd-control);
  box-shadow: none;
}
.compact {
  min-height: var(--sd-compact);
  padding: 0 0.65rem;
}
.square {
  width: var(--sd-h);
  padding: 0;
}
.square.compact {
  width: var(--sd-compact);
}
.sd-primary {
  color: #fff;
  background: var(--sd-primary, #275baf);
  border-color: #467bd0;
}
.sd-danger {
  color: var(--sd-error);
  border-color: currentColor;
  background: transparent;
}
.sd-ghost {
  background: transparent;
  border-color: transparent;
  color: var(--sd-muted);
}
.sd-button:enabled:hover {
  background: var(--sd-hover);
  color: var(--sd-text);
}
.sd-primary:enabled:hover {
  background: var(--sd-primary-hover, #3168c2);
  color: white;
}
.sd-button:disabled {
  cursor: not-allowed;
  opacity: 0.48;
}
</style>
