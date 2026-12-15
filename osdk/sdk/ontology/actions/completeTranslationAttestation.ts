import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeTranslationAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAttested: {
      displayName: 'IsAttested';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceArtifactId: {
      displayName: 'SourceArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceLanguage: {
      displayName: 'SourceLanguage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetLanguage: {
      displayName: 'TargetLanguage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    translatedAt: {
      displayName: 'TranslatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Apply the translationAttestation lexicon to a completed translation, recording translatedAt and setting isAttested to true.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAttested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceArtifactId: ActionParam.PrimitiveType<'string'>;

    readonly sourceLanguage: ActionParam.PrimitiveType<'string'>;

    readonly targetLanguage: ActionParam.PrimitiveType<'string'>;

    readonly translatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply the translationAttestation lexicon to a completed translation, recording translatedAt and setting isAttested to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeTranslationAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeTranslationAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply the translationAttestation lexicon to a completed translation, recording translatedAt and setting isAttested to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAttested]
 * @param {ActionParam.PrimitiveType<"string">} sourceArtifactId
 * @param {ActionParam.PrimitiveType<"string">} sourceLanguage
 * @param {ActionParam.PrimitiveType<"string">} targetLanguage
 * @param {ActionParam.PrimitiveType<"timestamp">} [translatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeTranslationAttestation extends ActionDefinition<completeTranslationAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeTranslationAttestation';
    description: 'Apply the translationAttestation lexicon to a completed translation, recording translatedAt and setting isAttested to true.';
    displayName: 'Complete Translation Attestation';
    modifiedEntities: {
      TranslationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeTranslationAttestation.ParamsDefinition;
    rid: 'ri.action.complete-translation-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-translation-attestation';

    signatures: completeTranslationAttestation.Signatures;
  };
  apiName: 'completeTranslationAttestation';
  type: 'action';
  unsanitizedApiName: 'complete-translation-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeTranslationAttestation: completeTranslationAttestation = {
  apiName: 'completeTranslationAttestation',
  type: 'action',
  unsanitizedApiName: 'complete-translation-attestation',
  osdkMetadata: $osdkMetadata,
};
