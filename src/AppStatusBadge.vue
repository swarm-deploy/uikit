<script setup lang="ts">
import Tag from 'primevue/tag'
withDefaults(
  defineProps<{ variant?: 'warning' | 'neutral' | 'success' | 'error' | 'info'; dot?: boolean }>(),
  { variant: 'neutral' },
)
</script>
<template>
  <Tag class="sd-badge" :class="variant"> <i v-if="dot" aria-hidden="true"></i><slot /> </Tag>
</template>
<style scoped>
.sd-badge {
  --tone: var(--sd-neutral);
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
  --dot: var(--sd-warning-dot);
  --fill: var(--sd-warning-fill);
}
.success {
  --tone: var(--sd-success);
}
.error {
  --tone: var(--sd-error);
}
.info {
  --tone: var(--sd-link);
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
</style>
