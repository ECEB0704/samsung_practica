import { Phase } from '../domain/model/phase.entity.js';

/**
 * Maps pipeline phase resources into domain entities.
 * @summary Assembler for Phase entity.
 * @author [Tu Nombre Completo]
 */
export class PhaseAssembler {
    /**
     * Converts a single phase resource payload into a domain entity.
     * @param {Object} resource - Phase resource payload from the infrastructure layer.
     * @returns {Phase} Phase entity.
     */
    static toEntityFromResource(resource) {
        return new Phase({ ...resource });
    }

    /**
     * Parses phase resources from a response and maps them into entities.
     * @param {import('axios').AxiosResponse<Array<Object>|Object>} response - HTTP response with phase resources.
     * @returns {Phase[]} Collection of phase entities, or an empty array on failure.
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) return [];
        let resources = response.data instanceof Array ? response.data : response.data['phases'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}