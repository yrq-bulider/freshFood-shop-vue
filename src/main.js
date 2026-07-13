import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import { syncTokenFromStore } from '@/utils/auth'
import 'nprogress/nprogress.css'
import './styles/index.scss'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// 必须在 app.use(pinia) 之前调用，让 request.js 用的 'satoken' key 在第一次受保护请求前就有值
syncTokenFromStore()

app.use(pinia)
app.use(router)
app.mount('#app')
