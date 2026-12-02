<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Contract {
  name: string
  signature: string
  introduced?: number
  curriedAt?: number
  curried?: string
  revised?: string
  reviseAt?: number
}
const props = defineProps<{ contracts: Contract[], frames: { focus: string, caption: string, version?: string }[] }>()
const { $clicks } = useSlideContext()
const frame = computed(() => props.frames[Math.min($clicks.value, props.frames.length - 1)])
function signature(item: Contract) {
  if (frame.value.focus === item.name && frame.value.version === '1-CPS') return item.signature
  if (item.curriedAt !== undefined && $clicks.value >= item.curriedAt) return item.curried
  if (item.reviseAt !== undefined && $clicks.value >= item.reviseAt) return item.revised
  return item.signature
}
const shown = computed(() => props.contracts.filter(item => $clicks.value >= (item.introduced ?? 0)))
</script>

<template>
  <div :key="$clicks" class="walk-caption step-fade"><strong v-if="frame.version">{{ frame.version }} · </strong>{{ frame.caption }}</div>
  <dl class="contracts" aria-label="Scala function contracts">
    <div v-for="item in shown" :key="item.name" class="step-fade" :class="{ current: item.name === frame.focus }">
      <dt>{{ item.name }}</dt>
      <dd>{{ signature(item) }}</dd>
    </div>
  </dl>
</template>
