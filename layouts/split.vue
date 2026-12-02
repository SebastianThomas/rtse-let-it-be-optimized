<script setup lang="ts">
import SlideFrame from '../components/SlideFrame.vue'
</script>

<template>
  <SlideFrame variant="split">
    <slot />
    <div class="comparison">
      <section><slot name="left" /></section>
      <section v-if="$slots.right"><slot name="right" /></section>
    </div>
  </SlideFrame>
</template>
