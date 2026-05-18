import { ResearchProgram } from '../domain/model/research-program.entity.js';

/**
 * Maps pipeline research program resources into domain entities.
 * @summary Assembler for ResearchProgram entity.
 * @author [Tu Nombre Completo]
 */
export class ResearchProgramAssembler {
    /**
     * Converts a single research program resource payload into a domain entity.
     * @param {Object} resource - Research program resource payload.
     * @returns {ResearchProgram} Research Program entity.
     */
    static toEntityFromResource(resource) {
        return new ResearchProgram({ ...resource });
    }

    /**
     * Parses research program resources from a response and maps them into entities.
     * @param {import('axios').AxiosResponse<Array<Object>|Object>} response - HTTP response with research program resources.
     * @returns {ResearchProgram[]} Collection of research program entities, or an empty array on failure.
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) return [];
        let resources = response.data instanceof Array ? response.data : response.data['research-programs'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}