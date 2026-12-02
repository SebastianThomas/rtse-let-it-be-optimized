<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef } from 'vue'
import { onCurtainHurry } from '../composables/curtainCue'

const cloth = useTemplateRef<HTMLCanvasElement>('cloth')
let frame = 0
let host: Element | null = null
let scene: Animation | undefined
let releaseHurry: (() => void) | undefined
const width = 1280
const height = 720
const columns = 156
const rows = 20
// Remaining time after a second forward press.
const hurriedMs = 320

function ease(value: number) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

// Each vertical ribbon follows the same lift, but responds to the lateral pull
// at a different time along its length. The two inner hems can overlap at rest.
let shadow = [56, 15, 32]
let highlight = [163, 59, 80]

function shade(light: number) {
  const mix = (channel: number) => Math.round(shadow[channel] + (highlight[channel] - shadow[channel]) * light)
  return 'rgb(' + mix(0) + ',' + mix(1) + ',' + mix(2) + ')'
}

function draw(ctx: CanvasRenderingContext2D, time: number, scale = 1) {
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  const lift = ease((time - .21) / .32)
  const fly = ease((time - .63) / .37)
  const motion = Math.sin(Math.PI * time)
  for (const side of [1, -1]) {
    const lag = side === 1 ? 0 : .037
    const lines: number[][] = []
    const lights: number[][] = []
    for (let col = 0; col <= columns; col++) {
      const u = col / columns
      const line: number[] = []
      const light: number[] = []
      // Darken the leading edge so each half reads as a separate drape.
      const edge = .62 + .38 * ease((1 - u) / .03)
      for (let row = 0; row <= rows; row++) {
        const v = row / rows
        const pull = ease((time - .29 - lag - v * .15) / .47)
        const pleat = u * 47 + .75 * Math.sin(u * 14 + side) + v * .8
        const wave = 2.2 * Math.sin(v * 4.8 - time * 9 + side * .4) * motion
        const ripple = Math.sin(pleat + wave)
        const reach = 1 - pull * .81
        const x = -22 + u * 675 * reach - fly * 190
          + ripple * (4 + 7 * pull) * Math.sin(Math.PI * u)
          + 33 * Math.sin(v * Math.PI) * Math.sin(Math.PI * pull) * u
        const hem = 731 - lift * (35 + 45 * Math.sin(Math.PI * u) + 12 * ripple)
          - fly * 125 - pull * (55 + 48 * u)
        line.push(side === 1 ? x : width - x, -16 + v * (hem + 16))
        // Folds gather tighter as the cloth is pulled, which deepens the valleys.
        // The ripple travels through the cloth; the pleats keep their place in the light.
        const fold = (.5 + .5 * Math.cos(pleat + .3 * wave + .48 * ripple)) ** (1.35 + .5 * pull)
        // Stage light falls off under the proscenium and towards the floor.
        const vertical = .66 + .34 * ease(v / .38) - .1 * v * v
        const tone = .9 + .1 * Math.sin(u * 12 + side)
        light.push(Math.min(1, fold * vertical * tone * edge))
      }
      lines.push(line)
      lights.push(light)
    }

    // A soft cast shadow on the stage separates the cloth from the photograph.
    const last = lines[columns]
    ctx.save()
    ctx.shadowColor = 'rgba(8, 2, 5, .55)'
    ctx.shadowBlur = 34 * scale
    ctx.shadowOffsetX = side * 10 * scale
    ctx.shadowOffsetY = 8 * scale
    ctx.fillStyle = shade(0)
    ctx.beginPath()
    for (let i = 0; i < last.length; i += 2) ctx.lineTo(last[i], last[i + 1])
    for (let col = columns - 1; col >= 0; col--) ctx.lineTo(lines[col][last.length - 2], lines[col][last.length - 1])
    for (let i = last.length - 2; i >= 0; i -= 2) ctx.lineTo(lines[0][i], lines[0][i + 1])
    ctx.closePath()
    ctx.fill()
    ctx.restore()

    for (let col = 1; col <= columns; col++) {
      const previous = lines[col - 1]
      const line = lines[col]
      const top = Math.min(previous[1], line[1])
      const bottom = Math.max(previous[previous.length - 1], line[line.length - 1])
      const gradient = ctx.createLinearGradient(0, top, 0, bottom)
      for (let row = 0; row <= rows; row++) {
        const y = (previous[row * 2 + 1] + line[row * 2 + 1]) / 2
        const light = (lights[col - 1][row] + lights[col][row]) / 2
        gradient.addColorStop(Math.min(1, Math.max(0, (y - top) / (bottom - top))), shade(light))
      }
      ctx.fillStyle = gradient
      ctx.beginPath()
      for (let i = 0; i < line.length; i += 2) ctx.lineTo(previous[i], previous[i + 1])
      // Slight overdraw prevents hairline gaps between adjacent ribbons.
      for (let i = line.length - 2; i >= 0; i -= 2) ctx.lineTo(line[i] + side * .8, line[i + 1])
      ctx.closePath()
      ctx.fill()
    }
  }
}

// Match the backing store to the projected size so the folds stay crisp.
function resolution(canvas: HTMLCanvasElement) {
  const projected = (host?.getBoundingClientRect().width || width) * (window.devicePixelRatio || 1)
  const scale = Math.min(2, Math.max(1, projected / width))
  const w = Math.round(width * scale)
  if (canvas.width !== w) {
    canvas.width = w
    canvas.height = Math.round(height * scale)
  }
  return scale
}

function curtainAnimations() {
  return (host?.parentElement ?? document).getAnimations({ subtree: true })
    .filter(a => a instanceof CSSAnimation && ['opera-scene', 'hold-opera-title'].includes(a.animationName))
}

function hurry() {
  if (!scene || scene.playState !== 'running' || scene.playbackRate !== 1) return false
  const end = scene.effect?.getComputedTiming().endTime
  const remaining = Number(end) - Number(scene.currentTime)
  if (!(remaining > hurriedMs)) return false
  const rate = remaining / hurriedMs
  for (const animation of curtainAnimations()) animation.updatePlaybackRate(rate)
  return true
}

function animate(event: Event) {
  if (!host || event.target !== host || (event as AnimationEvent).animationName !== 'opera-scene') return
  const animation = host.getAnimations().find(a => a instanceof CSSAnimation && a.animationName === 'opera-scene')
  const canvas = cloth.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx || !animation) return
  scene = animation
  const scale = resolution(canvas)
  cancelAnimationFrame(frame)
  function paint() {
    const time = animation?.effect?.getComputedTiming().progress
    if (time == null || !ctx) return
    draw(ctx, time, scale)
    if (animation?.playState === 'running') frame = requestAnimationFrame(paint)
  }
  paint()
}
onMounted(() => {
  if (!cloth.value) return
  const style = getComputedStyle(cloth.value)
  const rgb = (name: string) => style.getPropertyValue(name).trim().slice(1).match(/../g)!.map(pair => parseInt(pair, 16))
  shadow = rgb('--velvet-shadow')
  highlight = rgb('--velvet-light')
  host = cloth.value.closest('.slidev-page')
  const ctx = cloth.value.getContext('2d')
  if (ctx) draw(ctx, 0, resolution(cloth.value))
  host?.addEventListener('animationstart', animate)
  releaseHurry = onCurtainHurry(hurry)
})
onUnmounted(() => {
  host?.removeEventListener('animationstart', animate)
  releaseHurry?.()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <canvas ref="cloth" class="opera-cloth" :width="width" :height="height" aria-hidden="true" />
</template>
