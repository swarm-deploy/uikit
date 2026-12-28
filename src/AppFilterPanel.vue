<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  panelId: string
  toggleLabel: string
  columns: number
}>()

const open = ref(false)
</script>

<template>
  <header class="sd-filter-panel">
    <slot name="before" />
    <button class="sd-filter-toggle" type="button" :aria-expanded="open" :aria-controls="panelId" @click="open = !open">
      {{ toggleLabel }}
    </button>
    <div
      :id="panelId"
      class="sd-filter-bar"
      :class="{ 'sd-filter-bar--open': open }"
      :style="{ '--filter-columns': columns }"
    >
      <slot />
    </div>
    <slot name="after" />
  </header>
</template>

<style scoped>
.sd-filter-panel {
  container: sd-filters / inline-size;
  min-width: 0;
  display: block;
}
.sd-filter-toggle {
  display: none;
}
.sd-filter-bar {
  display: grid;
  grid-template-columns: repeat(var(--filter-columns), minmax(0, 1fr));
  gap: 10px;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  border: 1px solid var(--sd-line);
  border-radius: 10px;
  background: var(--sd-subtle);
  padding: 12px;
}
/* A descriptive menu can span more than two tracks in a six-column panel. */
@container sd-filters (width > 980px) {
  .sd-filter-bar :deep(.app-select:nth-last-child(-n + 2):not(:first-child) .app-select-menu) {
    left: auto;
    right: 0;
  }
}
@container sd-filters (max-width: 980px) {
  .sd-filter-bar {
    grid-template-columns: repeat(min(var(--filter-columns), 3), minmax(0, 1fr));
  }
  /* Right-align only the edge of each row. A final orphan starts on the left. */
  .sd-filter-bar :deep(.app-select:is(:nth-child(3n), :nth-child(2):last-child) .app-select-menu) {
    left: auto;
    right: 0;
  }
}
@container sd-filters (max-width: 720px) {
  .sd-filter-toggle {
    display: inline-flex;
    align-items: center;
    width: max-content;
    max-width: 100%;
    cursor: pointer;
    min-height: 2.3rem;
    border: 1px solid var(--sd-border);
    border-radius: 0.45rem;
    background: var(--sd-raised);
    color: var(--sd-text);
    padding: 0.45rem 0.75rem;
    font: inherit;
    font-size: 0.84rem;
  }
  .sd-filter-bar {
    display: none;
    grid-template-columns: 1fr;
    padding: 10px;
  }
  .sd-filter-bar--open {
    display: grid;
  }
  .sd-filter-bar :deep(.app-select-menu) {
    width: 100%;
    max-width: 100%;
  }
}
</style>
