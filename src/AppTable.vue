<script setup lang="ts">
defineProps<{ label: string }>()
</script>
<template>
  <div class="sd-table">
    <table :aria-label="label">
      <thead>
        <slot name="head" />
      </thead>
      <tbody>
        <slot />
      </tbody>
    </table>
    <slot name="footer" />
  </div>
</template>
<style scoped>
.sd-table {
  min-width: 0;
  border: 1px solid var(--sd-line);
  border-radius: 10px;
  background: var(--sd-panel);
  overflow: clip;
}
table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 0.875rem;
  text-align: left;
}
thead {
  background: var(--sd-subtle);
}
:slotted(th),
:slotted(td) {
  padding: 0.8rem 1rem;
  text-align: left;
  overflow-wrap: anywhere;
}
:slotted(th) {
  font-weight: 550;
  color: var(--sd-secondary);
}
:slotted(td) {
  border-top: 1px solid var(--sd-line);
}
tbody :slotted(tr:hover) {
  background: var(--sd-hover);
}
</style>
