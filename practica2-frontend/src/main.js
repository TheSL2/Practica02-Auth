import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { setupResponseInterceptor } from './plugins/axios'

const app = createApp(App)

app.use(createPinia())
app.use(router)

setupResponseInterceptor(router)

app.mount('#app')