<script setup lang="ts">
import { useSlideContext } from '@slidev/client'

defineProps<{ variant: string }>()
const { $frontmatter } = useSlideContext()
</script>

<template>
  <main class="slidev-layout seminar-page" :class="`page--${variant}`">
    <div class="page-body">
      <div v-if="$frontmatter.kicker || $frontmatter.chapter" class="page-kicker">
        {{ $frontmatter.kicker || $frontmatter.chapter }}
      </div>
      <slot />
    </div>
  </main>
</template>
