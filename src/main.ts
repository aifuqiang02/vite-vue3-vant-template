import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Vant from 'vant'
import 'vant/lib/index.css'
import '@fontsource/space-grotesk/400.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import '@material-symbols/font-400/outlined.css'

import App from './App.vue'
import { registerDirectives } from './directives'
import router from './router'
import { useAppStore } from './stores/app'
import './assets/styles/global.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(Vant)
registerDirectives(app)

useAppStore(pinia).initialize()
app.mount('#app')
