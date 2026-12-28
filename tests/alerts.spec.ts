// @vitest-environment jsdom
import { afterEach, beforeEach, beforeAll, afterAll, describe, expect, it, vi } from 'vitest'
import { mount, enableAutoUnmount, flushPromises } from '@vue/test-utils'
import { AppSelect, AppTabs, SwarmUI } from '../src'
import AlertsPage from '../examples/alerts/AlertsPage.vue'
import { sampleAlerts, selectAlerts } from '../examples/alerts/records'
import ru from '../examples/alerts/ru.json'

enableAutoUnmount(afterEach)
beforeAll(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  }))
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
})
beforeEach(() => {
  window.history.replaceState(null, '', '/')
})
afterAll(() => {
  vi.unstubAllGlobals()
})
const render = () => mount(AlertsPage, { attachTo: document.body, global: { plugins: [SwarmUI] } })
describe('Alerts example', () => {
  it('combines status, type and resource with localized free text and keeps input order', () => {
    const data = sampleAlerts(Date.now())
    const query = { text: 'УЗЕЛ', kind: 'node_disconnected', resource: 'worker-03', status: '' }
    const ordered = selectAlerts(data, query, ru.types, 'ru', false)
    expect(ordered.map((row) => row.status)).toEqual(['resolved', 'open'])
    expect(data[0].status).toBe('open')
    expect(selectAlerts(data, { ...query, status: 'open' }, ru.types, 'ru', false)).toEqual([ordered[1]])
    expect(selectAlerts(data, { ...query, kind: 'sync_failed' }, ru.types, 'ru', false)).toHaveLength(0)
  })
  it('resets the page after searching from the second page and supports clearing no results', async () => {
    const view = render()
    await view.get('button[aria-label="Далее"]').trigger('click')
    expect(view.text()).toContain('analytics_background-processing-worker-eu-west-01')
    const search = view.get('input[type="search"]')
    await search.setValue('worker-03')
    expect(view.findAll('tbody a')).toHaveLength(2)
    await search.setValue('nothing matches this')
    expect(view.text()).toContain(ru.empty)
    await view
      .findAll('button')
      .find((b) => b.text() === ru.clear)!
      .trigger('click')
    expect(view.text()).toContain('payments_api')
  })
  it('opens the chosen alert and shows related events only for its resource', async () => {
    const view = render()
    await view.findAll('tbody a')[1].trigger('click')
    await flushPromises()
    expect(location.hash).toBe('#alert_id=1077')
    const dialog = document.querySelector('[role="dialog"]')!
    expect(dialog.textContent).toContain('payments_api')
    const follow = Array.from(dialog.querySelectorAll('button')).find((b) => b.textContent === ru.follow)!
    follow.click()
    await flushPromises()
    expect(location.hash).toBe('')
    const events = view.get('.timeline')
    expect(events.text()).toContain('payments_api')
    expect(events.text()).not.toContain('worker-03')
  })
  it('starts on the dialog title and restores the trigger on Escape', async () => {
    const view = mount(AlertsPage, {
      attachTo: document.body,
      global: { plugins: [SwarmUI], stubs: { transition: false } },
    })
    const trigger = view.get('tbody a')
    const link = trigger.element as HTMLAnchorElement
    link.focus()
    await trigger.trigger('click')
    await vi.waitFor(() => {
      const dialog = document.querySelector('[role="dialog"]')!
      const title = document.getElementById(dialog.getAttribute('aria-labelledby')!)
      expect(title?.textContent).toBe(ru.details)
      expect(document.activeElement).toBe(title)
    })
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }))
    await vi.waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull()
      expect(document.activeElement).toBe(link)
    })
  })
})

describe('Filter controls', () => {
  it('can reset a selection when a search has no matches', async () => {
    const view = mount(AppSelect, {
      attachTo: document.body,
      global: { plugins: [SwarmUI] },
      props: {
        modelValue: 'worker',
        label: 'Resource',
        options: [{ value: 'worker', label: 'Worker' }],
        resetOption: { value: '', label: 'All resources' },
        searchable: true,
        searchLabel: 'Search resources',
        emptyMessage: 'No matches',
      },
    })
    const trigger = view.get('summary')
    trigger.element.focus()
    await trigger.trigger('click')
    const input = view.get('input[aria-label="Search resources"]')
    await vi.waitFor(() => expect(document.activeElement).toBe(input.element))
    await input.setValue('missing')
    expect(view.get('[role="status"]').text()).toBe('No matches')
    expect(view.findAll('button').map((button) => button.text())).toEqual(['All resources'])
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(view.get('button').element)
    await view.get('button').trigger('click')
    expect(document.activeElement).toBe(trigger.element)
    expect(view.emitted('update:modelValue')).toEqual([['']])
  })

  it('keeps unsaved input when navigating between persistent panels by keyboard', async () => {
    const view = mount(AppTabs, {
      attachTo: document.body,
      global: { plugins: [SwarmUI] },
      props: {
        modelValue: 'alerts',
        label: 'Activity',
        tabs: [{ value: 'alerts', label: 'Alerts' }, { value: 'events', label: 'Events' }],
        keepMounted: true,
        'onUpdate:modelValue': (value: string) => view.setProps({ modelValue: value }),
      },
      slots: { default: '<input />' },
    })
    const [first, second] = view.findAll('[role="tab"]')
    await view.get('input').setValue('payments')
    await first.trigger('keydown', { code: 'ArrowRight' })
    expect(second.attributes('aria-selected')).toBe('true')
    await second.trigger('keydown', { code: 'ArrowLeft' })
    expect(first.attributes('aria-selected')).toBe('true')
    expect(view.get('input').element.value).toBe('payments')
  })
})
