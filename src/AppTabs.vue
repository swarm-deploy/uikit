<script setup lang="ts">
import Tabs from 'primevue/tabs'
import Tab from 'primevue/tab'
import TabList from 'primevue/tablist'
import TabPanel from 'primevue/tabpanel'
import TabPanels from 'primevue/tabpanels'
const model = defineModel<string>({ required: true })
defineProps<{ label: string; tabs: { value: string; label: string }[]; keepMounted?: boolean }>()
</script>
<template>
  <Tabs v-model:value="model" class="sd-tabs" select-on-focus :lazy="!keepMounted">
    <TabList :pt="{ tabList: { 'aria-label': label } }">
      <Tab v-for="tab in tabs" :key="tab.value" :value="tab.value">
        <slot name="label" :tab="tab">{{ tab.label }}</slot>
      </Tab>
    </TabList>
    <TabPanels>
      <TabPanel v-for="tab in tabs" :key="tab.value" :value="tab.value">
        <slot :tab="tab" />
      </TabPanel>
    </TabPanels>
  </Tabs>
</template>
<style scoped>
.sd-tabs {
  --p-tabs-tablist-background: transparent;
  --p-tabs-tabpanel-background: transparent;
  --p-tabs-tablist-border-color: var(--sd-line);
  --p-tabs-tab-border-color: transparent;
  --p-tabs-tab-active-color: var(--sd-tab-active);
  --p-tabs-tab-color: var(--sd-muted);
  --p-tabs-tab-active-border-color: var(--sd-tab-indicator);
  --p-tabs-active-bar-background: var(--sd-tab-indicator);
  --p-tabs-active-bar-height: 2px;
  --p-tabs-tabpanel-padding: 1.125rem 0 0;
  --p-tabs-tab-padding: 0.8rem 0.9rem;
}
.sd-tabs :deep([role='tab']) {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 1rem;
  color: var(--sd-muted);
  background: transparent;
  font-size: 0.9rem;
  font-weight: 550;
}
.sd-tabs :deep([role='tab']:hover) {
  color: var(--sd-text);
}
.sd-tabs :deep([role='tab'][aria-selected='true']) {
  color: var(--sd-tab-active);
}
.sd-tabs :deep([role='tablist']) {
  background: transparent;
  gap: 0.35rem;
  border-bottom: 1px solid var(--sd-line);
}
.sd-tabs :deep([role='tabpanel']) {
  min-width: 0;
}
</style>
