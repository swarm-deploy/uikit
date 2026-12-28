<script setup lang="ts">
withDefaults(
  defineProps<{
    tag?: 'article' | 'div' | 'section'
  }>(),
  {
    tag: 'article',
  },
)
</script>

<template>
  <component :is="tag" class="app-card">
    <slot name="header" />
    <slot />
    <slot name="footer" />
  </component>
</template>

<style scoped>
@layer swd-base {
  .app-card {
    min-width: 0;
    border: 1px solid transparent;
    border-radius: 8px;
    background: var(--sd-card, var(--sd-panel));
  }
}
</style>
