<script setup lang="ts">
import { useSlideContext } from '@slidev/client'

const { $frontmatter, $page } = useSlideContext()
</script>

<template>
  <footer v-if="$frontmatter.footer !== false" class="seminar-footer" :class="{ inverse: $frontmatter.layout === 'section' }">
    <span>{{ $frontmatter.section }}</span>
    <span class="page-number" :aria-label="`Slide ${$page}`">{{ $page }}</span>
  </footer>
</template>
