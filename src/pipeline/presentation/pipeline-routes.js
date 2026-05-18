/**
 * Lazy-loaded route definitions for the Pipeline bounded context.
 * Registered as children of the `/pipeline` route in the application router.
 *
 * @module pipelineRoutes
 * @author [Tu Nombre Completo]
 */

// Lazy-loaded components
const pipelineAnalytics = () => import('./views/pipeline-analytics.vue');

const pipelineRoutes = [
    {
        path: 'research-programs',
        name: 'pipeline-research-programs',
        component: pipelineAnalytics,
        meta: { title: 'Pipeline Analytics' }
    }
];

export default pipelineRoutes;