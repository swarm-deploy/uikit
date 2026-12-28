// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { AppMultiSelect } from '../src'

enableAutoUnmount(afterEach)

describe('AppMultiSelect', () => {
  it('keeps hidden selections when filtering by an alias and clears the whole set', async () => {
    const view = mount(AppMultiSelect, {
      attachTo: document.body,
      props: {
        label: 'Services',
        modelValue: [7],
        options: [
          { value: 7, label: 'API', description: 'Storage' },
          { value: 8, label: 'API', description: 'Billing', searchText: 'payments_api' },
        ],
        searchable: true,
        searchLabel: 'Search services',
        clearLabel: 'Clear all',
      },
    })
    await view.get('summary').trigger('click')
    const search = view.get('input[aria-label="Search services"]')
    await search.setValue('Payments')
    expect(view.get('label').text()).toContain('Billing')
    await search.trigger('keydown', { key: 'ArrowDown' })
    const checkbox = view.get('input[type="checkbox"]')
    expect(document.activeElement).toBe(checkbox.element)
    await checkbox.setValue(true)
    expect(view.emitted('update:modelValue')).toEqual([[[7, 8]]])
    await view.setProps({ modelValue: [7, 8] })
    await view.get('button').trigger('click')
    expect(view.emitted('update:modelValue')?.at(-1)).toEqual([[]])
    await search.trigger('keydown', { key: 'Escape' })
    expect(document.activeElement).toBe(view.get('summary').element)
    expect(view.find('details[open]').exists()).toBe(false)
    expect(view.findAll('input[type="checkbox"]')).toHaveLength(2)
  })

  it('keeps the numeric reset choice available when a single-value search has no matches', async () => {
    const view = mount(AppMultiSelect, {
      attachTo: document.body,
      props: {
        multiple: false,
        modelValue: 15,
        label: 'Duration',
        options: [{ value: 15, label: 'Last 15 minutes' }],
        resetOption: { value: 0, label: 'All time' },
        searchable: true,
        emptyMessage: 'No matches',
      },
    })
    const trigger = view.get('summary')
    await trigger.trigger('click')
    await view.get('input[type="search"]').setValue('missing')
    expect(view.get('[role="status"]').text()).toBe('No matches')
    expect(view.findAll('button').map((button) => button.text())).toEqual(['All time'])
    await view.get('button').trigger('click')
    expect(view.emitted('update:modelValue')).toEqual([[0]])
    expect(document.activeElement).toBe(trigger.element)
  })
})
