<script setup>
// Workflow diagram: rows of steps joined by arrows, drawn as SVG.
// Usage in markdown: <FlowMap name="endToEnd" />. Content lives in maps.js.
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { maps } from './maps'
import { icons } from './icons'

const props = defineProps({ name: { type: String, required: true } })

const W = 688, NODE_W = 120, NODE_H = 88, WIDE_H = 56, GAP = 22, ROW_GAP = 64
const ENTRY = 98 // where an arrow from the row above lands, clear of the row name

const map = computed(() => {
  const { rows, title } = maps[props.name]
  let y = 24
  const laid = rows.map((row) => {
    const h = row.wide ? WIDE_H : NODE_H
    const nodes = row.nodes.map((n, i) => ({
      ...n, x: i * (NODE_W + GAP), y, w: row.wide ? W : NODE_W, h,
      lines: [].concat(n.title),
    }))
    const out = { ...row, y, h, nodes }
    y += h + ROW_GAP
    return out
  })
  const edges = []
  laid.forEach((row, r) => {
    row.nodes.slice(1).forEach((n) => edges.push(`M${n.x - GAP + 2} ${n.y + n.h / 2}H${n.x - 7}`))
    const next = laid[r + 1]
    if (!next) return
    const top = row.y + row.h + 2, end = next.y - 7
    if (next.join) {
      row.nodes.forEach((n) => edges.push(`M${n.x + n.w / 2} ${top}V${end}`))
    } else {
      const last = row.nodes[row.nodes.length - 1]
      const from = row.wide ? ENTRY : last.x + last.w / 2
      edges.push(from === ENTRY ? `M${ENTRY} ${top}V${end}` : `M${from} ${top}v8q0 8 -8 8H${ENTRY + 8}q-8 0 -8 8V${end}`)
    }
  })
  const all = laid.flatMap((r) => r.nodes)
  return { title, rows: laid, edges, h: y - ROW_GAP + 4, auto: all.some((n) => n.auto), charge: all.some((n) => n.charge) }
})

// VitePress preloads linked pages by reading link.pathname, which SVG links do not have.
const root = ref(null)
onMounted(() => root.value.querySelectorAll('a').forEach((a) => {
  a.pathname = new URL(a.href.baseVal, location.href).pathname
}))
</script>

<template>
  <figure ref="root" class="map">
    <div class="map-scroll" tabindex="0" role="group" :aria-label="map.title">
      <svg :viewBox="`0 0 ${W} ${map.h}`" :aria-label="map.title">
        <defs>
          <marker :id="`arrow-${name}`" viewBox="0 0 8 8" refX="2" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0 0L8 4L0 8z" class="map-head" />
          </marker>
        </defs>
        <path v-for="d in map.edges" :key="d" :d="d" class="map-edge" :marker-end="`url(#arrow-${name})`" />
        <g v-for="row in map.rows" :key="row.name" :data-tone="row.tone" class="map-row">
          <text v-if="row.name" x="0" :y="row.y - 10" class="map-name">{{ row.name }}</text>
          <component :is="n.link ? 'a' : 'g'" v-for="n in row.nodes" :key="n.lines.join()" :href="n.link && withBase(n.link)" class="map-node" :class="{ auto: n.auto }">
            <rect :x="n.x + 1" :y="n.y + 1" :width="n.w - 2" :height="n.h - 2" rx="10" />
            <template v-if="row.wide">
              <component :is="icons[n.icon]" :x="n.x + 16" :y="n.y + 17" :size="22" :stroke-width="1.75" aria-hidden="true" />
              <text :x="n.x + 52" :y="n.y + 25" class="map-title start">{{ n.lines[0] }}</text>
              <text :x="n.x + 52" :y="n.y + 43" class="map-sub start">{{ n.sub }}</text>
            </template>
            <template v-else>
              <component :is="icons[n.icon]" :x="n.x + n.w / 2 - 11" :y="n.y + 12" :size="22" :stroke-width="1.75" aria-hidden="true" />
              <text v-for="(l, i) in n.lines" :key="l" :x="n.x + n.w / 2" :y="n.y + 54 + i * 17" class="map-title">{{ l }}</text>
              <text v-if="n.sub" :x="n.x + n.w / 2" :y="n.y + 73" class="map-sub">{{ n.sub }}</text>
            </template>
            <g v-if="n.charge" class="map-charge">
              <circle :cx="n.x + n.w - 16" :cy="n.y + 17" r="10" />
              <component :is="icons.coin" :x="n.x + n.w - 23" :y="n.y + 10" :size="14" :stroke-width="2" aria-hidden="true" />
              <title>Logs a charge</title>
            </g>
          </component>
        </g>
      </svg>
    </div>
    <figcaption v-if="map.auto || map.charge">
      <span v-if="map.auto"><i class="map-key auto" />Done by the system</span>
      <span v-if="map.charge"><i class="map-key charge"><component :is="icons.coin" :size="12" :stroke-width="2" aria-hidden="true" /></i>Logs a charge for the client</span>
    </figcaption>
  </figure>
</template>
