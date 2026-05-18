import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { PipelineApi } from '../infrastructure/pipeline-api.js';
import { PhaseAssembler } from '../infrastructure/phase.assembler.js';
import { TherapeuticAreaAssembler } from '../infrastructure/therapeutic-area.assembler.js';
import { ModalityAssembler } from '../infrastructure/modality.assembler.js';
import { ResearchProgramAssembler } from '../infrastructure/research-program.assembler.js';

const pipelineApi = new PipelineApi();

/**
 * Application service store for the Pipeline bounded context.
 * @summary Coordinates state management, cross-referencing catalogs, and fetches read-only data.
 * @author [Tu Nombre Completo]
 */
export const usePipelineStore = defineStore('pipeline', () => {
    // State
    const phases = ref([]);
    const therapeuticAreas = ref([]);
    const modalities = ref([]);
    const researchPrograms = ref([]);
    const errors = ref([]);

    const phasesLoaded = ref(false);
    const therapeuticAreasLoaded = ref(false);
    const modalitiesLoaded = ref(false);
    const researchProgramsLoaded = ref(false);

    /**
     * Loads phases from infrastructure and updates state.
     */
    function fetchPhases() {
        pipelineApi.getPhases().then(response => {
            phases.value = PhaseAssembler.toEntitiesFromResponse(response);
            phasesLoaded.value = true;
        }).catch(error => errors.value.push(error));
    }

    /**
     * Loads therapeutic areas from infrastructure and updates state.
     */
    function fetchTherapeuticAreas() {
        pipelineApi.getTherapeuticAreas().then(response => {
            therapeuticAreas.value = TherapeuticAreaAssembler.toEntitiesFromResponse(response);
            therapeuticAreasLoaded.value = true;
        }).catch(error => errors.value.push(error));
    }

    /**
     * Loads modalities from infrastructure and updates state.
     */
    function fetchModalities() {
        pipelineApi.getModalities().then(response => {
            modalities.value = ModalityAssembler.toEntitiesFromResponse(response);
            modalitiesLoaded.value = true;
        }).catch(error => errors.value.push(error));
    }

    /**
     * Loads research programs from infrastructure and updates state.
     */
    function fetchResearchPrograms() {
        pipelineApi.getResearchPrograms().then(response => {
            researchPrograms.value = ResearchProgramAssembler.toEntitiesFromResponse(response);
            researchProgramsLoaded.value = true;
        }).catch(error => errors.value.push(error));
    }

    /**
     * Computed property that maps research programs with their respective
     * Phase, Therapeutic Area, and Modality names instead of IDs.
     * Excludes createdAt and updatedAt for view compliance.
     * @type {import('vue').ComputedRef<Array<Object>>}
     */
    const mappedResearchPrograms = computed(() => {
        if (!researchProgramsLoaded.value || !phasesLoaded.value || !therapeuticAreasLoaded.value || !modalitiesLoaded.value) {
            return [];
        }

        return researchPrograms.value.map(rp => {
            const phase = phases.value.find(p => p.id === rp.phaseId);
            const therapeuticArea = therapeuticAreas.value.find(t => t.id === rp.therapeuticAreaId);
            const modality = modalities.value.find(m => m.id === rp.modalityId);

            return {
                id: rp.id,
                moleculeName: rp.moleculeName,
                therapeuticArea: therapeuticArea ? therapeuticArea.name : 'Unknown',
                potentialIndications: rp.potentialIndications,
                phase: phase ? phase.name : 'Unknown',
                modality: modality ? modality.name : 'Unknown'
            };
        });
    });

    return {
        phases,
        therapeuticAreas,
        modalities,
        researchPrograms,
        errors,
        phasesLoaded,
        therapeuticAreasLoaded,
        modalitiesLoaded,
        researchProgramsLoaded,
        mappedResearchPrograms,
        fetchPhases,
        fetchTherapeuticAreas,
        fetchModalities,
        fetchResearchPrograms
    };
});