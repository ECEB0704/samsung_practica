<script setup>
/**
 * View that renders clinical trial analytic graphics and proportional distributions.
 * @summary Employs custom array reduce and map functions to compute proportions for Phase and Modality doughnut charts.
 * @author [Tu Nombre Completo]
 */
import { onMounted, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { usePipelineStore } from '../../application/pipeline.store.js';

const { t } = useI18n();
const store = usePipelineStore();

onMounted(() => {
  // Safety check fetching to ensure analytics display correctly on direct navigations
  if (!store.phasesLoaded) store.fetchPhases();
  if (!store.modalitiesLoaded) store.fetchModalities();
  if (!store.researchProgramsLoaded) store.fetchResearchPrograms();
});

/**
 * Calculates custom analytics data distribution for clinical Phases.
 * @returns {Object} Configured PrimeVue chart structural data payload.
 */
const phaseChartData = computed(() => {
  if (!store.phasesLoaded || !store.researchProgramsLoaded) return {};

  // Analytical computation using filter/reduce/map functions
  const labels = store.phases.map(phase => phase.name);
  const data = store.phases.map(phase => {
    return store.researchPrograms.filter(rp => rp.phaseId === phase.id).length;
  });

  return {
    labels: labels,
    datasets: [
      {
        data: data,
        backgroundColor: ['#008080', '#20B2AA', '#3CB371', '#2E8B57', '#8FBC8F']
      }
    ]
  };
});

/**
 * Calculates custom analytics data distribution for study Modalities.
 * @returns {Object} Configured PrimeVue chart structural data payload.
 */
const modalityChartData = computed(() => {
  if (!store.modalitiesLoaded || !store.researchProgramsLoaded) return {};

  // Analytical computation using filter/reduce/map functions
  const labels = store.modalities.map(modality => modality.name);
  const data = store.modalities.map(modality => {
    return store.researchPrograms.filter(rp => rp.modalityId === modality.id).length;
  });

  return {
    labels: labels,
    datasets: [
      {
        data: data,
        backgroundColor: ['#4682B4', '#63B8FF', '#5CACEE', '#4A708B', '#B0C4DE']
      }
    ]
  };
});

const chartOptions = {
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        usePointStyle: true
      }
    }
  },
  responsive: true,
  maintainAspectRatio: false
};
</script>

<template>
  <div class="flex flex-column gap-4" aria-label="Pipeline Analytics Screen">
    <div class="surface-section p-4 border-round shadow-1">
      <h1 class="text-3xl font-bold text-900 m-0">
        {{ t('analytics.title') }}
      </h1>
    </div>

    <div class="grid" aria-label="Analytics Dashboards Layout">
      <div class="col-12 md:col-6">
        <pv-card class="shadow-1 h-full" aria-label="Phase Proportions Panel">
          <template #header>
            <div class="px-4 pt-4">
              <span class="text-xl font-semibold text-800">
                {{ t('analytics.research-per-phase') }}
              </span>
            </div>
          </template>
          <template #content>
            <div class="flex justify-content-center align-items-center relative" style="height: 300px;">
              <pv-chart
                  v-if="store.phasesLoaded && store.researchProgramsLoaded"
                  type="doughnut"
                  :data="phaseChartData"
                  :options="chartOptions"
                  class="w-full h-full"
                  aria-label="Phase Distribution Doughnut Chart"
              />
              <pv-progress-spinner v-else aria-label="Loading Phase Analytics" />
            </div>
          </template>
        </pv-card>
      </div>

      <div class="col-12 md:col-6">
        <pv-card class="shadow-1 h-full" aria-label="Modality Proportions Panel">
          <template #header>
            <div class="px-4 pt-4">
              <span class="text-xl font-semibold text-800">
                {{ t('analytics.research-per-modality') }}
              </span>
            </div>
          </template>
          <template #content>
            <div class="flex justify-content-center align-items-center relative" style="height: 300px;">
              <pv-chart
                  v-if="store.modalitiesLoaded && store.researchProgramsLoaded"
                  type="doughnut"
                  :data="modalityChartData"
                  :options="chartOptions"
                  class="w-full h-full"
                  aria-label="Modality Distribution Doughnut Chart"
              />
              <pv-progress-spinner v-else aria-label="Loading Modality Analytics" />
            </div>
          </template>
        </pv-card>
      </div>
    </div>
  </div>
</template>

<script>
// Make sure to add pv-chart and pv-progress-spinner registrations in your main.js if you haven't yet!
import Chart from 'primevue/chart';
import ProgressSpinner from 'primevue/progressspinner';
</script>

<style scoped>
</style>