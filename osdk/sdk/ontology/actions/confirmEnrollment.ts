import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmEnrollment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    courseOfferingRef: {
      displayName: 'CourseOfferingRef';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrolledAt: {
      displayName: 'EnrolledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    enrollmentStatus: {
      displayName: 'EnrollmentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    learnerIdentityRef: {
      displayName: 'LearnerIdentityRef';
      multiplicity: false;
      nullable: false;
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Confirms a pending enrollment after governor verification of the learner identity from the store.
   */
  export interface Params {
    readonly courseOfferingRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrolledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly enrollmentStatus: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly learnerIdentityRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms a pending enrollment after governor verification of the learner identity from the store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmEnrollment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmEnrollment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirms a pending enrollment after governor verification of the learner identity from the store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} courseOfferingRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enrolledAt]
 * @param {ActionParam.PrimitiveType<"string">} enrollmentStatus
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} learnerIdentityRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface confirmEnrollment extends ActionDefinition<confirmEnrollment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmEnrollment';
    description: 'Confirms a pending enrollment after governor verification of the learner identity from the store.';
    displayName: 'Confirm Enrollment';
    modifiedEntities: {
      EnrollmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmEnrollment.ParamsDefinition;
    rid: 'ri.action.confirm-enrollment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-enrollment';

    signatures: confirmEnrollment.Signatures;
  };
  apiName: 'confirmEnrollment';
  type: 'action';
  unsanitizedApiName: 'confirm-enrollment';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmEnrollment: confirmEnrollment = {
  apiName: 'confirmEnrollment',
  type: 'action',
  unsanitizedApiName: 'confirm-enrollment',
  osdkMetadata: $osdkMetadata,
};
