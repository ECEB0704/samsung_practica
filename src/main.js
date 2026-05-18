/**
 * Application entry point.
 * Bootstraps the Vue application with all required plugins, global PrimeVue components,
 * and directives before mounting it onto the `#app` DOM element.
 * * @module main
 * @summary Main entry file for application bootstrapping.
 * @author [Tu Nombre Completo]
 */
import { createApp } from 'vue';
import './style.css';
import App from './app.vue';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';

import {
    Button,
    Card,
    Toolbar,
    SelectButton,
    DataTable,
    Column,
    Toast,
    ToastService,
    ConfirmDialog,
    ConfirmationService,
    Dialog,
    DialogService,
} from "primevue";

import Chart from 'primevue/chart';
import ProgressSpinner from 'primevue/progressspinner';
import i18n from "./i18n.js";
import router from "./router.js";
import pinia from "./pinia.js";

createApp(App)
    .use(i18n)
    .use(router)
    .use(pinia)
    .use(PrimeVue, {
        theme: {
            preset: Aura
        },
        ripple: true
    })
    .use(ToastService)
    .use(ConfirmationService)
    .use(DialogService)
    .component('pv-button', Button)
    .component('pv-card', Card)
    .component('pv-toolbar', Toolbar)
    .component('pv-select-button', SelectButton)
    .component('pv-data-table', DataTable)
    .component('pv-column', Column)
    .component('pv-toast', Toast)
    .component('pv-confirm-dialog', ConfirmDialog)
    .component('pv-dialog', Dialog)
    .component('pv-chart', Chart)
    .component('pv-progress-spinner', ProgressSpinner)
    .mount('#app');