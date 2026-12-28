<script setup lang="ts">
import Tag from 'primevue/tag'
withDefaults(
  defineProps<{
    variant?: 'warning' | 'neutral' | 'success' | 'error' | 'info'
    dot?: boolean
    filled?: boolean
    compact?: boolean
  }>(),
  { variant: 'neutral' },
)
</script>
<template>
  <Tag
    class="sd-badge"
    :class="[variant, { 'app-status-badge': compact, ['app-status-badge--' + variant]: compact, filled }]"
  >
    <i v-if="dot" class="app-status-badge-dot" aria-hidden="true"></i>
    <slot />
  </Tag>
</template>
<style scoped>
.sd-badge {
  --tone: var(--sd-neutral);
  --stroke: var(--sd-neutral-border, var(--sd-border));
  --fill: var(--sd-neutral-fill);
  --dot: var(--sd-neutral-dot);
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.18rem 0.56rem;
  color: var(--tone);
  background: var(--fill);
  font-weight: 550;
  font-size: 0.8125rem;
  line-height: 1.35;
  border: 1px solid color-mix(in srgb, var(--tone) 19%, transparent);
  border-radius: 99px;
  white-space: nowrap;
}
.warning {
  --tone: var(--sd-warning);
  --stroke: var(--sd-warning-border, currentColor);
  --dot: var(--sd-warning-dot);
  --fill: var(--sd-warning-fill);
}
.success {
  --tone: var(--sd-success);
  --stroke: var(--sd-success-border, currentColor);
}
.error {
  --tone: var(--sd-error);
  --stroke: var(--sd-error-border, currentColor);
}
.info {
  --tone: var(--sd-link);
  --stroke: var(--sd-info-border, currentColor);
}
:is(.success, .error, .info) {
  --dot: currentColor;
  --fill: color-mix(in srgb, var(--tone) 10%, transparent);
}
i {
  background: var(--dot);
  border-radius: 100%;
  height: 0.42rem;
  width: 0.42rem;
}
.app-status-badge {
  gap: 5px;
  padding: 2px 10px;
  font-size: 0.8rem;
  font-weight: inherit;
  line-height: 1;
  background: transparent;
  border-color: var(--stroke);
}
.app-status-badge.neutral {
  --tone: var(--sd-muted);
}
.app-status-badge.filled {
  padding: 2px 8px;
  font-weight: 550;
  line-height: 1.25;
  background: color-mix(in srgb, var(--tone) 9%, transparent);
}
.app-status-badge i {
  width: 7px;
  height: 7px;
  flex: none;
  background: currentColor;
}
</style>
