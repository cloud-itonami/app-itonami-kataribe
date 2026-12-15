import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitWhistleblowerReport {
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
    isReviewed: {
      displayName: 'IsReviewed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reportCategory: {
      displayName: 'ReportCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewOutcome: {
      displayName: 'ReviewOutcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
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
   * Create a new whistleblower report record through the chigiri.ipLicenseClaim channel, setting submittedAt and isReviewed to false.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReviewed: ActionParam.PrimitiveType<'boolean'>;

    readonly reportCategory: ActionParam.PrimitiveType<'string'>;

    readonly reviewOutcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new whistleblower report record through the chigiri.ipLicenseClaim channel, setting submittedAt and isReviewed to false.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitWhistleblowerReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitWhistleblowerReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new whistleblower report record through the chigiri.ipLicenseClaim channel, setting submittedAt and isReviewed to false.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isReviewed
 * @param {ActionParam.PrimitiveType<"string">} reportCategory
 * @param {ActionParam.PrimitiveType<"string">} [reviewOutcome]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitWhistleblowerReport extends ActionDefinition<submitWhistleblowerReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitWhistleblowerReport';
    description: 'Create a new whistleblower report record through the chigiri.ipLicenseClaim channel, setting submittedAt and isReviewed to false.';
    displayName: 'Submit Whistleblower Report';
    modifiedEntities: {
      WhistleblowerReport: {
        created: true;
        modified: false;
      };
    };
    parameters: submitWhistleblowerReport.ParamsDefinition;
    rid: 'ri.action.submit-whistleblower-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-whistleblower-report';

    signatures: submitWhistleblowerReport.Signatures;
  };
  apiName: 'submitWhistleblowerReport';
  type: 'action';
  unsanitizedApiName: 'submit-whistleblower-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitWhistleblowerReport: submitWhistleblowerReport = {
  apiName: 'submitWhistleblowerReport',
  type: 'action',
  unsanitizedApiName: 'submit-whistleblower-report',
  osdkMetadata: $osdkMetadata,
};
