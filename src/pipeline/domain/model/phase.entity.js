/**
 * Phase entity within the Pipeline bounded context.
 * @summary Represents a clinical study phase.
 * @author [Tu Nombre Completo]
 */
export class Phase {
    /**
     * @param {Object} params - Entity attributes.
     * @param {?number} [params.id=null] - Phase identifier.
     * @param {string} [params.name=''] - Phase name.
     * @param {string} [params.description=''] - Phase description.
     */
    constructor({ id = null, name = '', description = '' }) {
        this.id = id;
        this.name = name;
        this.description = description;
    }
}