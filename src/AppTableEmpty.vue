<script setup lang="ts">
defineProps<{ message?: string }>()
</script>
<template>
  <div class="app-table-empty">
    <p>
      <slot>{{ message }}</slot>
    </p>
  </div>
</template>
<style scoped>
.app-table-empty {
  border: 1px dashed var(--sd-border);
  border-radius: 8px;
  padding: 12px;
}
p {
  margin: 0;
  color: var(--sd-muted);
  font-size: 0.88rem;
}
</style>
