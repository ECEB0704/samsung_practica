import { Modality } from '../domain/model/modality.entity.js';

/**
 * Maps pipeline modality resources into domain entities.
 * @summary Assembler for Modality entity.
 * @author [Tu Nombre Completo]
 */
export class ModalityAssembler {
    /**
     * Converts a single modality resource payload into a domain entity.
     * @param {Object} resource - Modality resource payload.
     * @returns {Modality} Modality entity.
     */
    static toEntityFromResource(resource) {
        return new Modality({ ...resource });
    }

    /**
     * Parses modality resources from a response and maps them into entities.
     * @param {import('axios').AxiosResponse<Array<Object>|Object>} response - HTTP response with modality resources.
     * @returns {Modality[]} Collection of modality entities, or an empty array on failure.
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) return [];
        let resources = response.data instanceof Array ? response.data : response.data['modalities'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}