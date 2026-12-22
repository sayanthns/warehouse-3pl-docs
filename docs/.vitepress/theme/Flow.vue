<script setup>
// Process flow: what people do on the left, what the system does on the right.
// Usage in markdown: <Flow name="endToEnd" />. Content lives in flows.js.
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { flows } from './flows'
import { icons } from './icons'

const props = defineProps({ name: { type: String, required: true } })
const flow = computed(() => flows[props.name])
</script>

<template>
  <div class="flow">
    <div class="flow-heads" aria-hidden="true">
      <span>{{ flow.left ?? 'Your team' }}</span>
      <span>{{ flow.right ?? 'The system, automatically' }}</span>
    </div>
    <section v-for="stage in flow.stages" :key="stage.name" class="flow-stage" :data-tone="stage.tone">
      <p class="flow-stage-name"><strong>{{ stage.name }}</strong><span v-if="stage.note">{{ stage.note }}</span></p>
      <ol class="flow-steps">
        <li v-for="step in stage.steps" :key="step.title" class="flow-step">
          <span class="flow-icon"><component :is="icons[step.icon]" :size="20" :stroke-width="1.75" aria-hidden="true" /></span>
          <div class="flow-body">
            <a v-if="step.link" class="flow-title" :href="withBase(step.link)">{{ step.title }}</a>
            <span v-else class="flow-title">{{ step.title }}</span>
            <span v-if="step.who" class="flow-who">{{ step.who }}</span>
            <p v-if="step.text" class="flow-text">{{ step.text }}</p>
          </div>
          <ul v-if="step.auto" class="flow-auto" :aria-label="flow.right ?? 'The system, automatically'">
            <li v-for="a in step.auto" :key="a">{{ a }}</li>
          </ul>
        </li>
      </ol>
    </section>
  </div>
</template>
