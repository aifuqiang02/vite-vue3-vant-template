import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Vant from 'vant'
import 'vant/lib/index.css'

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
