<script setup>
/**
 * Component that displays the read-only list of clinical research programs.
 * @summary Integrates PrimeVue DataTable with cross-referenced store state data.
 * @author [Tu Nombre Completo]
 */
import { storeToRefs } from 'pinia';
import { usePipelineStore } from '../../application/pipeline.store.js';

const store = usePipelineStore();
const { mappedResearchPrograms, researchProgramsLoaded } = storeToRefs(store);
</script>

<template>
  <div class="card" aria-label="Research Programs Table Container">
    <pv-data-table
        :value="mappedResearchPrograms"
        :loading="!researchProgramsLoaded"
        paginator
        :rows="5"
        :rows-per-page-options="[5, 10, 20]"
        striped-rows
        responsive-layout="scroll"
        aria-label="Clinical Research Programs List"
    >
      <pv-column field="id" header="ID" :sortable="true" class="w-1"></pv-column>
      <pv-column field="moleculeName" :header="$t('table.molecule-name')" :sortable="true" class="w-2"></pv-column>
      <pv-column field="therapeuticArea" :header="$t('table.therapeutic-area')" :sortable="true" class="w-2"></pv-column>
      <pv-column field="potentialIndications" :header="$t('table.potential-indications')" class="w-3"></pv-column>
      <pv-column field="phase" :header="$t('table.phase')" :sortable="true" class="w-2"></pv-column>
      <pv-column field="modality" :header="$t('table.modality')" :sortable="true" class="w-2"></pv-column>
    </pv-data-table>
  </div>
</template>

<style scoped>
.w-1 { width: 8%; }
.w-2 { width: 18%; }
.w-3 { width: 30%; }
</style>