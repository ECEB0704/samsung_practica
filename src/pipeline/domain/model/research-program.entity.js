/**
 * Research Program entity within the Pipeline bounded context.
 * @summary Represents the control summary of a research process for a molecule or vaccine.
 * @author [Tu Nombre Completo]
 */
export class ResearchProgram {
    /**
     * @param {Object} params - Entity attributes.
     * @param {?number} [params.id=null] - Research program identifier.
     * @param {string} [params.moleculeName=''] - Name of the molecule.
     * @param {?number} [params.therapeuticAreaId=null] - Identifier of the related therapeutic area.
     * @param {string} [params.potentialIndications=''] - Potential indications.
     * @param {?number} [params.phaseId=null] - Identifier of the related phase.
     * @param {?number} [params.modalityId=null] - Identifier of the related modality.
     * @param {string|null} [params.createdAt=null] - Creation timestamp.
     * @param {string|null} [params.updatedAt=null] - Last update timestamp.
     */
    constructor({
                    id = null,
                    moleculeName = '',
                    therapeuticAreaId = null,
                    potentialIndications = '',
                    phaseId = null,
                    modalityId = null,
                    createdAt = null,
                    updatedAt = null
                }) {
        this.id = id;
        this.moleculeName = moleculeName;
        this.therapeuticAreaId = therapeuticAreaId;
        this.potentialIndications = potentialIndications;
        this.phaseId = phaseId;
        this.modalityId = modalityId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}