<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { useTalkNavigation } from './composables/useTalkNavigation'

const { isPresenter, mode, move } = useTalkNavigation()
const nav = useNav()
const chapters = computed(() => nav.slides.value.filter(s => s.meta.slide.frontmatter.chapterJump))
function jump(event: Event) {
  const select = event.target as HTMLSelectElement
  if (select.value) nav.go(Number(select.value))
  select.value = ''
  select.blur()
}
</script>

<template>
  <div v-if="isPresenter" class="talk-controls" @mousedown.prevent>
    <select aria-label="Jump to chapter" @change="jump" @mousedown.stop>
      <option value="">Jump to…</option>
      <option v-for="s in chapters" :key="s.no" :value="s.no">
        {{ s.no }} · {{ s.meta.slide.frontmatter.section }}
      </option>
    </select>
    <button type="button" aria-label="Short presentation mode" :aria-pressed="mode === 'short'"
      title="Toggle optional slides in keyboard and remote navigation"
      @click="mode = mode === 'full' ? 'short' : 'full'">
      {{ mode === 'short' ? 'Short' : 'Full' }} mode
    </button>
    <template v-if="mode === 'short'">
      <button type="button" aria-label="Previous in short mode" @click="move(-1)">←</button>
      <button type="button" aria-label="Next in short mode" @click="move(1)">→</button>
    </template>
  </div>
</template>

<style scoped>
.talk-controls { display: flex; align-items: center; gap: .2rem; white-space: nowrap; }
button { font: inherit; padding: .25rem .45rem; cursor: pointer; }
button[aria-pressed="true"] { text-decoration: underline; text-underline-offset: .2em; }
</style>
