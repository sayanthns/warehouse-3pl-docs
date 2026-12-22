<script setup>
// Status path. Usage: <StatusTrack name="order" />. Content lives in flows.js.
import { computed } from 'vue'
import { tracks } from './flows'

const props = defineProps({ name: { type: String, required: true } })
const track = computed(() => tracks[props.name])
</script>

<template>
  <div class="track">
    <ol class="track-steps">
      <li v-for="s in track.steps" :key="s.name">
        <strong>{{ s.name }}</strong>
        <span>{{ s.when }}</span>
      </li>
    </ol>
    <p v-if="track.exit" class="track-exit"><strong>{{ track.exit.name }}</strong> {{ track.exit.when }}</p>
  </div>
</template>
