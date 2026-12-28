<script setup lang="ts">
defineProps<{
  label: string
  compact?: boolean
  fixed?: boolean
  summary?: boolean
  minWidth?: string
  tableClass?: string
}>()
</script>
<template>
  <div :class="compact ? 'app-table-wrap' : 'sd-table'">
    <div :class="compact ? 'app-table-scroll' : 'sd-table-body'">
      <table
        :aria-label="label"
        :class="[
          tableClass,
          {
            'app-table': compact,
            'app-table--fixed': fixed,
            'app-table--summary': summary,
          },
        ]"
        :style="{ minWidth }"
      >
        <slot name="colgroup" />
        <thead v-if="$slots.head">
          <slot name="head" />
        </thead>
        <tbody>
          <slot />
        </tbody>
      </table>
    </div>
    <slot name="footer" />
  </div>
</template>
<style scoped>
.sd-table {
  min-width: 0;
}
.sd-table-body table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 0.875rem;
  text-align: left;
}
.sd-table-body :slotted(th),
.sd-table-body :slotted(td) {
  padding: 0.8rem 1rem;
  text-align: left;
  overflow-wrap: anywhere;
}
.sd-table-body :slotted(th) {
  font-weight: 550;
  color: var(--sd-secondary);
}
.sd-table-body :slotted(td) {
  border-top: 1px solid var(--sd-line);
}
</style>
<style>
.app-table-wrap {
  min-width: 0;
}

.app-table-scroll {
  overflow-x: auto;
}

.app-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.app-table--fixed {
  table-layout: fixed;
}

.app-table th,
.app-table td {
  border-bottom: 1px solid var(--sd-line);
  vertical-align: middle;
  text-align: left;
}

.app-table th {
  padding: 9px 10px;
  color: var(--sd-muted);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  background: transparent;
}

.app-table td {
  padding: 13px 10px;
}

.app-table th:first-child,
.app-table td:first-child {
  padding-left: 16px;
}

.app-table th:last-child,
.app-table td:last-child {
  padding-right: 16px;
}

.app-table--summary {
  font-size: 0.9rem;
}

.app-table--summary tbody th,
.app-table--summary tbody td {
  vertical-align: top;
}

.app-table--summary tbody th {
  width: 38%;
  padding: 13px 10px;
  color: var(--sd-muted);
  font-weight: 600;
  font-size: inherit;
  letter-spacing: normal;
}

.app-table--summary td {
  overflow-wrap: anywhere;
  word-break: break-word;
}
</style>
