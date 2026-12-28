<script setup lang="ts">
import AppButton from './AppButton.vue'

defineProps<{
  label: string
  pageLabel: string
  previousLabel: string
  nextLabel: string
  hasPrevious: boolean
  hasNext: boolean
  loading?: boolean
}>()
defineEmits<{ previous: []; next: [] }>()
</script>

<template>
  <nav class="app-pagination" :aria-label="label">
    <AppButton variant="secondary" compact :disabled="loading || !hasPrevious" @click="$emit('previous')">
      {{ previousLabel }}
    </AppButton>
    <span aria-live="polite">{{ pageLabel }}</span>
    <AppButton variant="secondary" compact :disabled="loading || !hasNext" @click="$emit('next')">
      {{ nextLabel }}
    </AppButton>
  </nav>
</template>

<style scoped>
.app-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
}
</style>
