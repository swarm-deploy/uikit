<script setup lang="ts">
defineProps<{ label: string }>()
</script>
<template>
  <div class="sd-table">
    <table :aria-label="label">
      <slot name="colgroup" />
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
}
table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 0.875rem;
  text-align: left;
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
</style>
