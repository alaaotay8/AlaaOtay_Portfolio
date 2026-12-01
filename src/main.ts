import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/martian-mono/standard.css'
import './styles/tokens.css'
import './styles/base.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { i18n } from './i18n'
import { enableReveal, vReveal } from './composables/reveal'

document.documentElement.lang = i18n.global.locale.value
enableReveal()

createApp(App).use(router).use(i18n).directive('reveal', vReveal).mount('#app')
