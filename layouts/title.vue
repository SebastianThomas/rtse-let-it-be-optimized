<script setup lang="ts">
import { useNav } from '@slidev/client'

const { isPrintMode } = useNav()
defineProps<{
  whiteCover?: boolean
  authors?: string
  venue?: string
  speaker?: string
  seminar?: string
  seminarLink?: string
  dateline?: string
  logo?: string
  logoAlt?: string
}>()
</script>

<template>
  <main class="title-page" :class="{ 'white-cover': whiteCover && !isPrintMode }">
    <div class="title-band"><slot /></div>
    <div class="title-credits">
      <p v-if="authors" class="title-authors">{{ authors }}</p>
      <p v-if="venue">{{ venue }}</p>
      <div class="title-event">
        <p v-if="speaker">Presented by: <strong>{{ speaker }}</strong></p>
        <p v-if="seminar">{{ seminar }}</p>
        <p v-if="dateline" class="title-date">{{ dateline }}</p>
      </div>
    </div>
    <img v-if="logo" class="title-logo" :src="logo" :alt="logoAlt || ''">
    <a v-if="seminarLink" class="seminar-page-link" :href="seminarLink">Slides: {{ seminarLink }}</a>
  </main>
</template>
