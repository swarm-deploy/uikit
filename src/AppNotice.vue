<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{ floating?: boolean; closeLabel?: string }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <Teleport to="body" :disabled="!floating">
    <div v-bind="$attrs" class="app-notice" :class="{ 'app-notice--floating': floating }">
      <slot />
      <button v-if="closeLabel" type="button" class="app-notice-link" @click="$emit('close')">
        {{ closeLabel }}
      </button>
    </div>
  </Teleport>
</template>

<style scoped>
.app-notice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--sd-line);
  border-radius: 8px;
  background: var(--sd-subtle);
  overflow-wrap: anywhere;
}

.app-notice--floating {
  position: fixed;
  inset-inline-end: 16px;
  inset-block-end: calc(var(--sd-mobile-navigation-height, 0px) + 16px);
  z-index: 36;
  max-width: min(460px, calc(100vw - 32px));
  box-shadow: var(--sd-shadow-popover, 0 4px 16px #0002);
}

.app-notice-link,
:slotted(.app-notice-link) {
  border: 0;
  padding: 2px 0;
  background: transparent;
  color: var(--sd-link);
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}

.app-notice-link:focus-visible,
:slotted(.app-notice-link:focus-visible) {
  outline: 2px solid var(--sd-focus);
  outline-offset: 2px;
}

.app-notice[role='alert'] > :slotted(strong) {
  color: var(--sd-error);
}
</style>
