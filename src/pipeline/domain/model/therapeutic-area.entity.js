/**
 * Therapeutic Area entity within the Pipeline bounded context.
 * @summary Represents a therapeutic area of medicine benefiting from the study.
 * @author [Tu Nombre Completo]
 */
export class TherapeuticArea {
    /**
     * @param {Object} params - Entity attributes.
     * @param {?number} [params.id=null] - Therapeutic area identifier.
     * @param {string} [params.name=''] - Therapeutic area name.
     */
    constructor({ id = null, name = '' }) {
        this.id = id;
        this.name = name;
    }
}