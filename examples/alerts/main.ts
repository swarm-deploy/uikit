import { createApp } from 'vue'
import { SwarmUI } from '../../src'
import AlertsPage from './AlertsPage.vue'
import './alerts.css'

createApp(AlertsPage).use(SwarmUI).mount('#app')
