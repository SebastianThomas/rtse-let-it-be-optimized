<script setup lang="ts">
import { useNav, useSlideContext } from '@slidev/client'
import { usePreferredReducedMotion } from '@vueuse/core'
import { computed, useTemplateRef } from 'vue'
import { useStepTimeline } from '../../composables/useStepTimeline'

const states = [
  { expression: '(2 + 3) × 4', caption: 'Start with the expression.' },
  { expression: '5 × 4', caption: 'Evaluate the sum.' },
  { expression: '20', caption: 'Evaluate the product.' },
]
const { $clicks, $page, $renderContext } = useSlideContext()
const { go, isPrintMode, isPrintWithClicks } = useNav()
const printSummary = computed(() => isPrintMode.value && !isPrintWithClicks.value)
const stage = computed(() => Math.min($clicks.value, states.length - 1))
const diagramStage = computed(() => printSummary.value ? 0 : stage.value)
const live = computed(() => !isPrintMode.value && ['slide', 'presenter'].includes($renderContext.value))
const reducedMotion = usePreferredReducedMotion()
const instant = computed(() => !live.value || reducedMotion.value === 'reduce')

const leaves = useTemplateRef('leaves')
const sum = useTemplateRef('sum')
const five = useTemplateRef('five')
const operands = useTemplateRef('operands')
const product = useTemplateRef('product')
const result = useTemplateRef('result')

useStepTimeline(diagramStage, instant, timeline => {
  timeline
    .to(leaves.value, { opacity: 0, y: -22, duration: 0.7 }, 0)
    .to(sum.value, { opacity: 0, duration: 0.5 }, 0.15)
    .fromTo(five.value, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.6)
    .to(operands.value, { opacity: 0, y: -22, duration: 0.7 }, 1)
    .to(product.value, { opacity: 0, duration: 0.5 }, 1.15)
    .fromTo(result.value, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.6)
})
</script>

<template>
  <div class="expression-trace">
    <svg viewBox="0 0 540 340" role="img" :aria-label="`Expression tree for ${states[diagramStage].expression}`">
      <g ref="operands">
        <path class="edges" d="M270 58 L155 166 M270 58 L385 166" />
        <g ref="leaves">
          <path class="edges" d="M155 166 L78 276 M155 166 L232 276" />
          <circle cx="78" cy="276" r="32"/><text x="78" y="276">2</text>
          <circle cx="232" cy="276" r="32"/><text x="232" y="276">3</text>
        </g>
        <circle cx="385" cy="166" r="32"/><text x="385" y="166">4</text>
        <circle class="operator" cx="155" cy="166" r="34"/>
        <text ref="sum" x="155" y="166">+</text>
        <text ref="five" x="155" y="166">5</text>
      </g>
      <circle class="operator" cx="270" cy="58" r="36"/>
      <text ref="product" x="270" y="58">×</text>
      <text ref="result" x="270" y="58">20</text>
    </svg>
    <ol aria-label="Reduction steps">
      <li v-for="(state, index) in states" :key="state.expression" :class="{ active: !printSummary && index === stage }">
        <button v-if="live" type="button" :aria-pressed="index === stage" @mousedown.prevent @click.stop="go($page, index)">
          {{ state.expression }}
        </button>
        <span v-else class="expression">{{ state.expression }}</span>
        <small>{{ state.caption }}</small>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.expression-trace { display: grid; grid-template-columns: 1.2fr 1fr; align-items: center; gap: 64px; }
svg { display: block; width: 100%; height: auto; }
.edges { fill: none; stroke: var(--secondary); stroke-width: 2; }
circle { fill: var(--paper); stroke: var(--secondary); stroke-width: 2; }
.operator { fill: var(--blue-wash); stroke: var(--blue); }
text { font: 38px var(--sans); fill: var(--ink); text-anchor: middle; dominant-baseline: central; }
.expression-trace ol { padding: 0; list-style: none; }
.expression-trace li { border-left: 3px solid var(--rule); margin: 0 0 15px; padding-inline-start: 20px; }
.expression-trace li.active { border-color: var(--blue); color: var(--blue-ink); }
button, .expression { display: block; font: 400 36px/1.15 var(--mono); padding: 0; color: inherit; }
button { cursor: pointer; }
button:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; }
small { display: block; margin-top: 3px; font: 24px/1.2 var(--sans); color: var(--secondary); }
</style>
