import { gsap } from 'gsap'
import { onMounted, onUnmounted, watch, type Ref } from 'vue'

/** A timeline unit is one click. Navigation always targets an absolute position. */
export function useStepTimeline(
  step: Readonly<Ref<number>>,
  instant: Readonly<Ref<boolean>>,
  build: (timeline: gsap.core.Timeline) => void,
) {
  let context: gsap.Context
  let motion: gsap.core.Tween | undefined
  let stop: (() => void) | undefined

  onMounted(() => {
    context = gsap.context(() => {
      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
      build(timeline)
      timeline.time(step.value)
      stop = watch([step, instant], ([position, snap]) => {
        motion?.kill()
        if (snap) timeline.time(position)
        else motion = timeline.tweenTo(position, { duration: 0.22, ease: 'power1.out' })
      }, { flush: 'sync' })
    })
  })

  onUnmounted(() => {
    stop?.()
    motion?.kill()
    context?.revert()
  })
}
