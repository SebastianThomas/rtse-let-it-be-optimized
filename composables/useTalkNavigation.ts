import { useNav } from '@slidev/client'
import { useLocalStorage } from '@vueuse/core'
import { hurryCurtain } from './curtainCue'

export function useTalkNavigation() {
  const nav = useNav()
  const mode = useLocalStorage<'full' | 'short'>('rtse-let-it-be-optimized:seminar-mode', 'short')

  function move(direction: 1 | -1, wholeSlide = false) {
    const forward = direction === 1
    if (forward && !wholeSlide && hurryCurtain())
      return
    const native = wholeSlide
      ? (forward ? nav.nextSlide : nav.prevSlide)
      : (forward ? nav.next : nav.prev)

    const withinSlide = !wholeSlide && (forward
      ? nav.clicks.value < nav.clicksTotal.value
      : nav.clicks.value > nav.clicksStart.value)
    if (mode.value !== 'short' || withinSlide)
      return native()

    const slides = nav.slides.value
    const adjacent = nav.currentSlideNo.value + direction
    let target = adjacent
    while (slides[target - 1]?.meta.slide.frontmatter.optional === true)
      target += direction

    if (target === adjacent)
      return native()
    if (target >= 1 && target <= slides.length) {
      // Slidev clamps the requested click to the target slide's registered range.
      return nav.go(target, !forward && !wholeSlide ? Number.MAX_SAFE_INTEGER : 0)
    }
  }

  return { mode, move, isPresenter: nav.isPresenter }
}
