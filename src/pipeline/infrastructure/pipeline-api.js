import { BaseApi } from '../../shared/infrastructure/base-api.js';
import { BaseEndpoint } from '../../shared/infrastructure/base-endpoint.js';

// TRUCO: Fallbacks hardcodeados por si Vite no lee el .env
const phasesPath = import.meta.env.VITE_PHASES_ENDPOINT_PATH || '/phases';
const therapeuticAreasPath = import.meta.env.VITE_THERAPEUTIC_AREAS_ENDPOINT_PATH || '/therapeutic-areas';
const modalitiesPath = import.meta.env.VITE_MODALITIES_ENDPOINT_PATH || '/modalities';
const researchProgramsPath = import.meta.env.VITE_RESEARCH_PROGRAMS_ENDPOINT_PATH || '/research-programs';

/**
 * Infrastructure gateway for Pipeline bounded-context endpoints.
 * @summary Exposes read-only operations for phases, therapeutic areas, modalities, and research programs delegating to BaseEndpoint.
 * @author [Tu Nombre Completo]
 */
export class PipelineApi extends BaseApi {
    #phasesEndpoint;
    #therapeuticAreasEndpoint;
    #modalitiesEndpoint;
    #researchProgramsEndpoint;

    constructor() {
        super();
        this.#phasesEndpoint = new BaseEndpoint(this, phasesPath);
        this.#therapeuticAreasEndpoint = new BaseEndpoint(this, therapeuticAreasPath);
        this.#modalitiesEndpoint = new BaseEndpoint(this, modalitiesPath);
        this.#researchProgramsEndpoint = new BaseEndpoint(this, researchProgramsPath);
    }

    /**
     * Fetches all phases.
     * @returns {Promise<import('axios').AxiosResponse>} Promise resolving to the phases response.
     */
    getPhases() {
        return this.#phasesEndpoint.getAll();
    }

    /**
     * Fetches all therapeutic areas.
     * @returns {Promise<import('axios').AxiosResponse>} Promise resolving to the therapeutic areas response.
     */
    getTherapeuticAreas() {
        return this.#therapeuticAreasEndpoint.getAll();
    }

    /**
     * Fetches all modalities.
     * @returns {Promise<import('axios').AxiosResponse>} Promise resolving to the modalities response.
     */
    getModalities() {
        return this.#modalitiesEndpoint.getAll();
    }

    /**
     * Fetches all research programs.
     * @returns {Promise<import('axios').AxiosResponse>} Promise resolving to the research programs response.
     */
    getResearchPrograms() {
        return this.#researchProgramsEndpoint.getAll();
    }
}