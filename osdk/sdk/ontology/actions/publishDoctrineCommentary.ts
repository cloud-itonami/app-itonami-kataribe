import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishDoctrineCommentary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commentaryTitle: {
      displayName: 'CommentaryTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    doctrineReference: {
      displayName: 'DoctrineReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftedAt: {
      displayName: 'DraftedAt';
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
    isWellbecoming: {
      displayName: 'IsWellbecoming';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publishedAt: {
      displayName: 'PublishedAt';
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
   * Finalize and publish a doctrine commentary after passing musubi and Council gates, recording publishedAt and setting isWellbecoming.
   */
  export interface Params {
    readonly commentaryTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly doctrineReference: ActionParam.PrimitiveType<'string'>;

    readonly draftedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWellbecoming?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize and publish a doctrine commentary after passing musubi and Council gates, recording publishedAt and setting isWellbecoming.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishDoctrineCommentary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishDoctrineCommentary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize and publish a doctrine commentary after passing musubi and Council gates, recording publishedAt and setting isWellbecoming.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commentaryTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} doctrineReference
 * @param {ActionParam.PrimitiveType<"timestamp">} draftedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWellbecoming]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishDoctrineCommentary extends ActionDefinition<publishDoctrineCommentary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishDoctrineCommentary';
    description: 'Finalize and publish a doctrine commentary after passing musubi and Council gates, recording publishedAt and setting isWellbecoming.';
    displayName: 'Publish Doctrine Commentary';
    modifiedEntities: {
      DoctrineCommentary: {
        created: true;
        modified: false;
      };
    };
    parameters: publishDoctrineCommentary.ParamsDefinition;
    rid: 'ri.action.publish-doctrine-commentary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-doctrine-commentary';

    signatures: publishDoctrineCommentary.Signatures;
  };
  apiName: 'publishDoctrineCommentary';
  type: 'action';
  unsanitizedApiName: 'publish-doctrine-commentary';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishDoctrineCommentary: publishDoctrineCommentary = {
  apiName: 'publishDoctrineCommentary',
  type: 'action',
  unsanitizedApiName: 'publish-doctrine-commentary',
  osdkMetadata: $osdkMetadata,
};
