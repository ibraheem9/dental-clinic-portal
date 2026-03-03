import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { initializeStorage } from './services/storage.js';
import './style.css';

initializeStorage();

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
