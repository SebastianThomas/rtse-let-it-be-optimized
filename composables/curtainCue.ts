// A forward press during the curtain hurries it to its end instead of leaving
// the opening slide. Windows of the same profile share the cue, so the
// presenter console and the audience view finish together.
const channel = typeof BroadcastChannel === 'undefined'
  ? undefined
  : new BroadcastChannel('rtse-let-it-be-optimized:curtain')
const handlers = new Set<() => boolean>()

function hurryHere() {
  let handled = false
  for (const hurry of handlers) handled = hurry() || handled
  return handled
}
channel?.addEventListener('message', hurryHere)

export function onCurtainHurry(hurry: () => boolean) {
  handlers.add(hurry)
  return () => handlers.delete(hurry)
}

/** Returns true when a running curtain absorbed the press. */
export function hurryCurtain() {
  if (!hurryHere()) return false
  channel?.postMessage('hurry')
  return true
}
