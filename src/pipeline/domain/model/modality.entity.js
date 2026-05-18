/**
 * Modality entity within the Pipeline bounded context.
 * @summary Represents the modality of product distribution (molecule, vaccine, etc.).
 * @author [Tu Nombre Completo]
 */
export class Modality {
    /**
     * @param {Object} params - Entity attributes.
     * @param {?number} [params.id=null] - Modality identifier.
     * @param {string} [params.name=''] - Modality name.
     */
    constructor({ id = null, name = '' }) {
        this.id = id;
        this.name = name;
    }
}