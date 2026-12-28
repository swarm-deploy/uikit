<script setup lang="ts">
withDefaults(
  defineProps<{
    tag?: 'article' | 'section'
    headerClass?: string
    contentClass?: string
  }>(),
  {
    tag: 'article',
    headerClass: '',
    contentClass: '',
  },
)
</script>

<template>
  <component :is="tag" class="app-panel">
    <header v-if="$slots.header" class="app-panel-header" :class="headerClass">
      <slot name="header" />
    </header>
    <div class="app-panel-content" :class="contentClass">
      <slot />
    </div>
  </component>
</template>

<style scoped>
@layer swd-base {
  .app-panel {
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--sd-line);
    border-radius: 8px;
    background: var(--sd-subtle);
  }

  .app-panel-header {
    flex: 0 0 auto;
  }

  .app-panel-content {
    min-width: 0;
  }
}
</style>
