import { afterEach, expect, it, vi } from 'vitest'

import { $pluginDecisions, pluginActive } from '@/contrib/plugins-store'

import plugin from '../plugins/kanban/plugin'

// Load the real plugin module without opening a board socket.
vi.mock('../plugins/kanban/api', async () => ({
  ...(await vi.importActual('../plugins/kanban/api')),
  bindApi: () => () => {}
}))

afterEach(() => {
  $pluginDecisions.set({})
})

it('activates Kanban in a browser that has no stored plugin decision', () => {
  $pluginDecisions.set({})

  expect(pluginActive(plugin.id, plugin.defaultEnabled ?? true)).toBe(true)
})

it('keeps an explicit user off-switch for Kanban', () => {
  $pluginDecisions.set({ [plugin.id]: false })

  expect(pluginActive(plugin.id, plugin.defaultEnabled ?? true)).toBe(false)
})
