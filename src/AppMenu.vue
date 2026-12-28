<script setup lang="ts">
import { ref } from 'vue'
import Menu from 'primevue/menu'
import AppButton from './AppButton.vue'
defineProps<{ label: string; items: { label: string; command: () => void }[] }>()
const menu = ref<InstanceType<typeof Menu>>()
</script>
<template>
  <AppButton
    icon-only
    compact
    variant="ghost"
    :aria-label="label"
    aria-haspopup="menu"
    @click="menu?.toggle($event)"
    ><slot
  /></AppButton>
  <Menu ref="menu" popup class="sd-popup" :model="items" :aria-label="label" />
</template>
