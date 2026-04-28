import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import Material from '@primeuix/themes/material'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import ru from 'primelocale/ru.json'
import 'primeflex/primeflex.css'

const app = createApp(App);

const pinia = createPinia();
app.use(pinia);
app.use(router);

// Aura, Material, Lara, Nora

app.use(PrimeVue, {
    theme: {
        preset: Material,
        options: {
            darkModeSelector: '.my-app-dark'
        }
    },
    locale: ru
    
});


app.use(ConfirmationService);
app.use(ToastService);

app.mount('#app');