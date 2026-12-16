import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordLexiconAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationCount: {
      displayName: 'AttestationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
      nullable: false;
      type: 'boolean';
    };
    lexiconEntryId: {
      displayName: 'LexiconEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Create a formal attestation binding a lexicon entry to a validated publication artifact.
   */
  export interface Params {
    readonly attestationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly attestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAttested: ActionParam.PrimitiveType<'boolean'>;

    readonly lexiconEntryId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a formal attestation binding a lexicon entry to a validated publication artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordLexiconAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordLexiconAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a formal attestation binding a lexicon entry to a validated publication artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [attestationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} attestedAt
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAttested
 * @param {ActionParam.PrimitiveType<"string">} lexiconEntryId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordLexiconAttestation extends ActionDefinition<recordLexiconAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordLexiconAttestation';
    description: 'Create a formal attestation binding a lexicon entry to a validated publication artifact.';
    displayName: 'Record Lexicon Attestation';
    modifiedEntities: {
      LexiconAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordLexiconAttestation.ParamsDefinition;
    rid: 'ri.action.record-lexicon-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-lexicon-attestation';

    signatures: recordLexiconAttestation.Signatures;
  };
  apiName: 'recordLexiconAttestation';
  type: 'action';
  unsanitizedApiName: 'record-lexicon-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordLexiconAttestation: recordLexiconAttestation = {
  apiName: 'recordLexiconAttestation',
  type: 'action',
  unsanitizedApiName: 'record-lexicon-attestation',
  osdkMetadata: $osdkMetadata,
};
