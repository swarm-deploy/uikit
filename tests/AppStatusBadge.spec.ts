// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { AppStatusBadge, SwarmUI } from '../src'

describe('AppStatusBadge', () => {
  it('hides the decorative indicator from assistive technology', () => {
    const wrapper = mount(AppStatusBadge, {
      global: { plugins: [SwarmUI] },
      props: { dot: true },
      slots: { default: 'Unknown' },
    })

    expect(wrapper.get('[aria-hidden]').attributes('aria-hidden')).toBe('true')
    expect(wrapper.text()).toBe('Unknown')
  })
})
