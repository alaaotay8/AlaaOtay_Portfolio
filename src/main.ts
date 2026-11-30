import '@fontsource/gloock/400.css'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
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
