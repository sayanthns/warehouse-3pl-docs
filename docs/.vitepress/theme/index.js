import DefaultTheme from 'vitepress/theme'
import Flow from './Flow.vue'
import StatusTrack from './StatusTrack.vue'
import './flows.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Flow', Flow)
    app.component('StatusTrack', StatusTrack)
  },
}
