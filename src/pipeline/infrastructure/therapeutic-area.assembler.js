import { TherapeuticArea } from '../domain/model/therapeutic-area.entity.js';

/**
 * Maps pipeline therapeutic area resources into domain entities.
 * @summary Assembler for TherapeuticArea entity.
 * @author [Tu Nombre Completo]
 */
export class TherapeuticAreaAssembler {
    /**
     * Converts a single therapeutic area resource payload into a domain entity.
     * @param {Object} resource - Therapeutic Area resource payload.
     * @returns {TherapeuticArea} Therapeutic Area entity.
     */
    static toEntityFromResource(resource) {
        return new TherapeuticArea({ ...resource });
    }

    /**
     * Parses therapeutic area resources from a response and maps them into entities.
     * @param {import('axios').AxiosResponse<Array<Object>|Object>} response - HTTP response with therapeutic area resources.
     * @returns {TherapeuticArea[]} Collection of therapeutic area entities, or an empty array on failure.
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) return [];
        let resources = response.data instanceof Array ? response.data : response.data['therapeutic-areas'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}