<script setup>
/**
 * Home View component of the application.
 * @summary Orchestrates the initialization and data fetching for the pipeline domain catalogs and renders the main pipeline table.
 * @author [Tu Nombre Completo]
 */
import { onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { usePipelineStore } from '../../../pipeline/application/pipeline.store.js';
import ResearchProgramTable from '../../../pipeline/presentation/components/research-program-table.component.vue';

const { t } = useI18n();
const store = usePipelineStore();

onMounted(() => {
  // Trigger eager loading for all catalogs and programs if not already loaded
  if (!store.phasesLoaded) store.fetchPhases();
  if (!store.therapeuticAreasLoaded) store.fetchTherapeuticAreas();
  if (!store.modalitiesLoaded) store.fetchModalities();
  if (!store.researchProgramsLoaded) store.fetchResearchPrograms();
});
</script>

<template>
  <div class="flex flex-column gap-4 p-2" aria-label="Home Dashboard">
    <section class="surface-section p-4 border-round shadow-1" aria-labelledby="home-heading">
      <h1 id="home-heading" class="text-3xl font-bold text-900 m-0 mb-2">
        {{ t('home.title') }}
      </h1>
      <p class="text-xl text-600 line-height-3 m-0 font-italic">
        "{{ t('home.content') }}"
      </p>
    </section>

    <section class="surface-card p-4 border-round shadow-1" aria-labelledby="table-heading">
      <h2 id="table-heading" class="text-2xl font-semibold text-800 m-0 mb-4">
        {{ t('home.table-title') }}
      </h2>
      <research-program-table />
    </section>
  </div>
</template>

<style scoped>
</style>