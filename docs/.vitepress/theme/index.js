import DefaultTheme from 'vitepress/theme'
import Flow from './Flow.vue'
import FlowMap from './FlowMap.vue'
import StatusTrack from './StatusTrack.vue'
import './flows.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Flow', Flow)
    app.component('FlowMap', FlowMap)
    app.component('StatusTrack', StatusTrack)
  },
}
