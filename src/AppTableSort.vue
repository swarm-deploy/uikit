<script setup lang="ts">
defineProps<{ direction: 'ascending' | 'descending' | 'none' }>()
defineEmits<{ sort: [] }>()
const indicator = { ascending: '↑', descending: '↓', none: '↕' }
</script>
<template>
  <th scope="col" :aria-sort="direction">
    <button class="app-table-sort" type="button" @click="$emit('sort')">
      <slot /> <span aria-hidden="true">{{ indicator[direction] }}</span>
    </button>
  </th>
</template>
<style scoped>
.app-table-sort {
  box-sizing: border-box;
  width: calc(100% + 20px);
  margin: -9px -10px;
  padding: 9px 10px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-align: left;
  cursor: pointer;
}
.app-table-sort:hover,
.app-table-sort:focus-visible {
  color: var(--sd-text);
}
.app-table-sort:focus-visible {
  outline: 1px solid var(--sd-focus);
  outline-offset: -1px;
}
.app-table-sort > span {
  display: inline-block;
  margin-left: 4px;
  color: var(--sd-link);
}
</style>
