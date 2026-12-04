<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $frontmatter, $page } = useSlideContext()
const showFooter = computed(() => $frontmatter.footer !== false)
const credits = computed<{ label: string, url: string }[]>(() => $frontmatter.credits ?? [])
</script>

<template>
  <footer v-if="showFooter || credits.length" class="seminar-footer" :class="{
    inverse: $frontmatter.layout === 'section',
    'on-cover': $frontmatter.layout === 'title' && !showFooter,
    'on-image': $frontmatter.creditOnImage === true,
  }">
    <span v-if="showFooter">{{ $frontmatter.section }}</span>
    <span v-if="credits.length" class="slide-credits" aria-label="Sources">
      <a v-for="credit in credits" :key="credit.url" :href="credit.url">{{ credit.label }}</a>
    </span>
    <span v-if="showFooter" class="page-number" :aria-label="`Slide ${$page}`">{{ $page }}</span>
  </footer>
</template>
