<script setup>
/**
 * View displayed when a user navigates to an unsupported or invalid route.
 * @summary Handles structural fallback rendering for missing routes and offers redirection to safe roots.
 * @author [Tu Nombre Completo]
 */
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();

/**
 * Redirects the application router to the safe Home path.
 * @returns {void}
 */
const navigateToHome = () => {
  router.push('/home');
};
</script>

<template>
  <div
      class="flex flex-column align-items-center justify-content-center gap-4 text-center mt-6"
      style="min-height: 50vh;"
      aria-label="Page Not Found Block"
  >
    <div class="surface-card p-6 shadow-2 border-round w-full max-w-30rem">
      <i class="pi pi-exclamation-triangle text-red-500 text-6xl mb-3" aria-hidden="true"></i>

      <h1 class="text-4xl font-bold text-900 m-0 mb-2">
        {{ t('page-not-found.title') }}
      </h1>

      <p class="text-600 mb-4 line-height-3">
        {{ t('page-not-found.content', { 'unavailable-route': route.path }) }}
      </p>

      <pv-button
          :label="t('page-not-found.go-home')"
          icon="pi pi-home"
          class="w-full"
          @click="navigateToHome"
          aria-label="Return to safe Home route"
      />
    </div>
  </div>
</template>

<style scoped>
.max-w-30rem {
  max-width: 30rem;
}
</style>