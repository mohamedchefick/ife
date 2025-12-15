import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index'
import './style.css'
import i18n from './plugins/i18n'
import { setupCalendar, Calendar, DatePicker } from 'v-calendar'
import 'v-calendar/style.css' // Très important pour le rendu visuel
import { createPinia } from 'pinia'

const app = createApp(App)

// ✅ On injecte les plugins AVANT le mount
app.use(router)
app.use(createPinia())
app.use(i18n)
app.use(setupCalendar, {}) // Plugin v-calendar

// ✅ On peut aussi enregistrer les composants globalement si besoin
app.component('VCalendar', Calendar)
app.component('VDatePicker', DatePicker)

// ✅ Enfin, on monte l'app
app.mount('#app')
