import { defineShortcutsSetup } from '@slidev/types'
import { useTalkNavigation } from '../composables/useTalkNavigation'

export default defineShortcutsSetup((actions, shortcuts) => {
  const { move } = useTalkNavigation()
  const overrides = new Map([
    [actions.next, () => move(1)],
    [actions.prev, () => move(-1)],
    [actions.nextSlide, () => move(1, true)],
    [actions.prevSlide, () => move(-1, true)],
  ])

  // Keep Slidev's keys, focus/overview guards and remote key-repeat behavior.
  return shortcuts.map(shortcut => ({
    ...shortcut,
    fn: (shortcut.fn && overrides.get(shortcut.fn)) || shortcut.fn,
  }))
})
