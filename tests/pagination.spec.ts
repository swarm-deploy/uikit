// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { AppPagination, SwarmUI } from '../src'

it('only navigates to available pages and blocks repeat requests while a page loads', async () => {
  const view = mount(AppPagination, {
    global: { plugins: [SwarmUI] },
    props: {
      label: 'Results',
      pageLabel: 'Page 1',
      previousLabel: 'Previous',
      nextLabel: 'Next',
      hasPrevious: false,
      hasNext: true,
    },
  })
  const [previous, next] = view.findAll('button')
  await previous.trigger('click')
  expect(view.emitted('previous')).toBeUndefined()
  await next.trigger('click')
  await view.setProps({ loading: true, hasPrevious: true })
  await next.trigger('click')
  await previous.trigger('click')
  expect(view.emitted('next')).toHaveLength(1)
  expect(view.emitted('previous')).toBeUndefined()
  await view.setProps({ loading: false, hasNext: false, pageLabel: 'Page 2' })
  expect(view.get('[aria-live]').text()).toBe('Page 2')
  await next.trigger('click')
  await previous.trigger('click')
  expect(view.emitted('next')).toHaveLength(1)
  expect(view.emitted('previous')).toHaveLength(1)
  view.unmount()
})
