// @vitest-environment jsdom
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import { AppCodeBlock, AppCopyButton, AppInfoPopover, AppTooltip, copyText } from '../src'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

it('copies the original YAML without line numbers, including trailing whitespace', async () => {
  const writeText = vi.fn()
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  const code = 'name: "<b>hello</b>"\r\n\r\nnext: true  \r\n'
  const wrapper = mount(AppCodeBlock, {
    props: {
      code,
      language: 'yaml',
      lineNumbers: true,
      wrap: true,
      copyable: true,
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
    },
  })
  expect(wrapper.get('code').text()).toContain('<b>hello</b>')
  expect(wrapper.find('b').exists()).toBe(false)
  await wrapper.get('button').trigger('click')
  await flushPromises()
  expect(writeText).toHaveBeenCalledExactlyOnceWith(code)
  expect(wrapper.get('button').attributes('aria-label')).toBe('Copied')
  await wrapper.setProps({ language: 'json', lineNumbers: false, code: '{"key":"<img>"}' })
  expect(wrapper.get('code').text()).toBe('{"key":"<img>"}')
  expect(wrapper.get('button').attributes('aria-label')).toBe('Copy')
  wrapper.unmount()
})

it('restores focus and reports failure if both clipboard methods fail', async () => {
  vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('blocked')) } })
  const button = document.createElement('button')
  document.body.appendChild(button)
  button.focus()
  const execCommand = vi.fn(() => false)
  Object.defineProperty(document, 'execCommand', { configurable: true, value: execCommand })
  try {
    expect(await copyText('foo')).toBe(false)
    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(document.activeElement).toBe(button)
    expect(document.querySelector('textarea')).toBeNull()
  } finally {
    Reflect.deleteProperty(document, 'execCommand')
    button.remove()
  }
})

it('does not confirm a failed copy or a late result for a different value', async () => {
  let finish!: () => void
  const writeText = vi
    .fn()
    .mockRejectedValueOnce(new Error('blocked'))
    .mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve
        }),
    )
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  const wrapper = mount(AppCopyButton, { props: { value: 'first', label: 'Copy', copiedLabel: 'Copied' } })
  const button = wrapper.get('button')
  await button.trigger('click')
  await flushPromises()
  expect(button.attributes('aria-label')).toBe('Copy')
  await button.trigger('click')
  await wrapper.setProps({ value: 'second' })
  finish()
  await flushPromises()
  expect(button.attributes('aria-label')).toBe('Copy')
  wrapper.unmount()
})

it('allows copying empty text, disables null and restarts the feedback timer', async () => {
  vi.useFakeTimers()
  const writeText = vi.fn()
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  const wrapper = mount(AppCopyButton, {
    props: { value: null, label: 'Copy', copiedLabel: 'Copied', showLabel: true },
  })
  const button = wrapper.get('button')
  expect(button.element.disabled).toBe(true)
  await wrapper.setProps({ value: '' })
  await button.trigger('click')
  expect(writeText).toHaveBeenCalledExactlyOnceWith('')
  await vi.advanceTimersByTimeAsync(1000)
  await button.trigger('click')
  await vi.advanceTimersByTimeAsync(600)
  expect(button.text()).toBe('Copied')
  await vi.advanceTimersByTimeAsync(1000)
  expect(button.text()).toBe('Copy')
  wrapper.unmount()
})

it('describes the focused trigger and removes its tooltip on blur', async () => {
  const wrapper = mount(AppTooltip, { props: { text: 'Help', as: 'button' } })
  const button = wrapper.get('button')
  await button.trigger('focus')
  const description = document.getElementById(button.attributes('aria-describedby')!)
  expect(description?.textContent).toBe('Help')
  await button.trigger('blur')
  expect(description?.isConnected).toBe(false)
  wrapper.unmount()
})

it('keeps a pinned hint open after pointer leave and closes it on Escape', async () => {
  const wrapper = mount(AppInfoPopover, { props: { id: 'help', label: 'Details' }, slots: { default: 'More' } })
  await wrapper.get('button').trigger('click')
  await wrapper.trigger('pointerleave', { pointerType: 'mouse' })
  expect(wrapper.get('[role="tooltip"]').text()).toBe('More')
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  await flushPromises()
  expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
  wrapper.unmount()
})
