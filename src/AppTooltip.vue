<script setup lang="ts">
import { nextTick, ref, useId, watch, type Component } from 'vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    as?: string | Component
    text: string
    placement?: 'top' | 'bottom'
  }>(),
  { as: 'span', placement: 'bottom' },
)

const id = useId()
const tip = ref<HTMLElement>()
const open = ref(false)
const position = ref({ left: '0px', top: '0px' })

watch(open, (visible, _, cleanup) => {
  if (!visible) return
  const hide = () => {
    open.value = false
  }
  window.addEventListener('scroll', hide, true)
  window.addEventListener('resize', hide)
  cleanup(() => {
    window.removeEventListener('scroll', hide, true)
    window.removeEventListener('resize', hide)
  })
})

async function show(event: Event) {
  const target = event.currentTarget as HTMLElement
  open.value = true
  await nextTick()
  if (!tip.value) return
  const rect = target.getBoundingClientRect()
  const { width, height } = tip.value.getBoundingClientRect()
  const above = props.placement === 'top' || rect.bottom + height + 6 > window.innerHeight
  const left = Math.min(rect.left + (rect.width - width) / 2, window.innerWidth - width - 8)
  const top = above && rect.top > height + 6 ? rect.top - height - 6 : rect.bottom + 6
  position.value = { left: Math.max(8, left) + 'px', top: top + 'px' }
}
</script>

<template>
  <component
    :is="as"
    v-bind="$attrs"
    :data-tooltip="text"
    :aria-describedby="open ? id : undefined"
    @mouseenter="show"
    @focus="show"
    @mouseleave="open = false"
    @blur="open = false"
    @keydown.esc="open = false"
    @click="open = false"
  >
    <slot />
    <Teleport to="body">
      <span v-if="open" :id="id" class="sd-tooltip" role="tooltip" :style="position">{{ text }}</span>
    </Teleport>
  </component>
</template>

<style scoped>
.sd-tooltip {
  position: fixed;
  z-index: 1000;
  box-sizing: border-box;
  width: max-content;
  max-width: min(22rem, calc(100vw - 16px));
  padding: 6px 9px;
  border: 1px solid var(--sd-border-hover);
  border-radius: 6px;
  background: var(--sd-raised);
  color: var(--sd-text);
  box-shadow: var(--sd-shadow-popover, 0 4px 16px #0002);
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.2;
  overflow-wrap: anywhere;
  pointer-events: none;
}
</style>
