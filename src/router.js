/**
 * Application router configuration.
 * Registers all top-level routes, wires bounded-context child routes,
 * and applies the global navigation guard that manages document titles.
 *
 * @module router
 * @author [Tu Nombre Completo]
 */
import { createRouter, createWebHistory } from "vue-router";
import Home from "./shared/presentation/views/home.vue";
import pipelineRoutes from "./pipeline/presentation/pipeline-routes.js";

// Define lazy-loaded components for routes
const pageNotFound = () => import('./shared/presentation/views/page-not-found.vue');

const routes = [
    { path: '/home',            name: 'home',       component: Home, meta: { title: 'Home' } },
    { path: '/pipeline',        name: 'pipeline',   children: pipelineRoutes },
    { path: '/',                redirect: '/home' },
    { path: '/:pathMatch(.*)*', name: 'not-found',  component: pageNotFound, meta: { title: 'Page Not Found' } }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: routes,
});

/**
 * Global navigation guard that updates the document title.
 *
 * @param {import('vue-router').RouteLocationNormalized} to - Target route.
 * @param {import('vue-router').RouteLocationNormalized} from - Previous route.
 * @param {import('vue-router').NavigationGuardNext} next - Guard continuation callback.
 * @returns {void}
 */
router.beforeEach((to, from, next) => {
    console.log(`Navigating from ${from.name} to ${to.name}`);
    let baseTitle = 'Merck Clinical Development Programs Platform';
    document.title = `${baseTitle} - ${to.meta['title'] || 'App'}`;
    return next();
});

export default router;