import type { Plugin } from 'vue'
import PrimeVue from 'primevue/config'
import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'
import './style.css'

export { default as AppButton } from './AppButton.vue'
export { default as AppSelect } from './AppSelect.vue'
export { default as AppSearch } from './AppSearch.vue'
export { default as AppStatusBadge } from './AppStatusBadge.vue'
export { default as AppTable } from './AppTable.vue'
export { default as AppTabs } from './AppTabs.vue'
export { default as AppMenu } from './AppMenu.vue'
export { default as AppDialog } from './AppDialog.vue'

const scheme = {
  primary: { color: 'var(--sd-accent)', hoverColor: 'var(--sd-focus)', contrastColor: '#ffffff' },
  text: { color: 'var(--sd-text)', mutedColor: 'var(--sd-muted)' },
  content: {
    background: 'var(--sd-panel)',
    borderColor: 'var(--sd-line)',
    color: 'var(--sd-text)',
    hoverBackground: 'var(--sd-hover)',
    hoverColor: 'var(--sd-text)',
  },
  formField: {
    background: 'var(--sd-field)',
    borderColor: 'var(--sd-border)',
    hoverBorderColor: 'var(--sd-border-hover)',
    focusBorderColor: 'var(--sd-focus)',
    color: 'var(--sd-text)',
    placeholderColor: 'var(--sd-muted)',
    iconColor: 'var(--sd-muted)',
  },
  highlight: {
    background: 'var(--sd-selected)',
    focusBackground: 'var(--sd-selected)',
    color: 'var(--sd-link)',
    focusColor: 'var(--sd-link)',
  },
  overlay: {
    select: { background: 'var(--sd-raised)', borderColor: 'var(--sd-border)', color: 'var(--sd-text)' },
    popover: { background: 'var(--sd-raised)', borderColor: 'var(--sd-border)', color: 'var(--sd-text)' },
    modal: { background: 'var(--sd-panel)', borderColor: 'var(--sd-border)', color: 'var(--sd-text)' },
  },
}

export const swarmPreset: ReturnType<typeof definePreset> = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{blue.50}',
      100: '{blue.100}',
      200: '{blue.200}',
      300: '{blue.300}',
      400: '{blue.400}',
      500: '{blue.500}',
      600: '{blue.600}',
      700: '{blue.700}',
      800: '{blue.800}',
      900: '{blue.900}',
      950: '{blue.950}',
    },
    focusRing: { color: 'var(--sd-focus)', width: '2px', offset: '2px' },
    formField: { borderRadius: 'var(--sd-radius)', paddingX: '0.75rem', paddingY: '0.5rem', shadow: 'none' },
    colorScheme: { light: scheme, dark: scheme },
  },
  components: {
    select: { dropdown: { width: '2.25rem' }, option: { padding: '0.6rem 0.75rem' } },
    dialog: { root: { borderRadius: '12px' } },
  },
})

export const SwarmUI: Plugin = {
  install(app) {
    app.use(PrimeVue, {
      theme: { preset: swarmPreset, options: { darkModeSelector: '[data-theme="dark"]', cssLayer: true } },
      ripple: false,
    })
  },
}
