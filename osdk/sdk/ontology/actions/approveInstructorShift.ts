import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveInstructorShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    courseOfferingRef: {
      displayName: 'CourseOfferingRef';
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
    instructorRef: {
      displayName: 'InstructorRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalState: {
      displayName: 'ProposalState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedShiftEnd: {
      displayName: 'ProposedShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedShiftStart: {
      displayName: 'ProposedShiftStart';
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
   * Approves a proposed instructor shift assignment after passing all three governor checks.
   */
  export interface Params {
    readonly courseOfferingRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instructorRef: ActionParam.PrimitiveType<'string'>;

    readonly proposalState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedShiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedShiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a proposed instructor shift assignment after passing all three governor checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveInstructorShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveInstructorShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a proposed instructor shift assignment after passing all three governor checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [courseOfferingRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instructorRef
 * @param {ActionParam.PrimitiveType<"string">} [proposalState]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedShiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedShiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveInstructorShift extends ActionDefinition<approveInstructorShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveInstructorShift';
    description: 'Approves a proposed instructor shift assignment after passing all three governor checks.';
    displayName: 'Approve Instructor Shift';
    modifiedEntities: {
      InstructorShiftProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: approveInstructorShift.ParamsDefinition;
    rid: 'ri.action.approve-instructor-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-instructor-shift';

    signatures: approveInstructorShift.Signatures;
  };
  apiName: 'approveInstructorShift';
  type: 'action';
  unsanitizedApiName: 'approve-instructor-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveInstructorShift: approveInstructorShift = {
  apiName: 'approveInstructorShift',
  type: 'action',
  unsanitizedApiName: 'approve-instructor-shift',
  osdkMetadata: $osdkMetadata,
};
