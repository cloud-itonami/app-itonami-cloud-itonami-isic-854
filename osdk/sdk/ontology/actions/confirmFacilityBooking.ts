import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmFacilityBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingEnd: {
      displayName: 'BookingEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    bookingStart: {
      displayName: 'BookingStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    confirmed: {
      displayName: 'Confirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    facilityName: {
      displayName: 'FacilityName';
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
   * Confirms a facility booking reservation for a course offering or administrative event.
   */
  export interface Params {
    readonly bookingEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly bookingStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly confirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly courseOfferingRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms a facility booking reservation for a course offering or administrative event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmFacilityBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmFacilityBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirms a facility booking reservation for a course offering or administrative event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} bookingEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} bookingStart
 * @param {ActionParam.PrimitiveType<"boolean">} [confirmed]
 * @param {ActionParam.PrimitiveType<"string">} [courseOfferingRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmFacilityBooking extends ActionDefinition<confirmFacilityBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmFacilityBooking';
    description: 'Confirms a facility booking reservation for a course offering or administrative event.';
    displayName: 'Confirm Facility Booking';
    modifiedEntities: {
      FacilityBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmFacilityBooking.ParamsDefinition;
    rid: 'ri.action.confirm-facility-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-facility-booking';

    signatures: confirmFacilityBooking.Signatures;
  };
  apiName: 'confirmFacilityBooking';
  type: 'action';
  unsanitizedApiName: 'confirm-facility-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmFacilityBooking: confirmFacilityBooking = {
  apiName: 'confirmFacilityBooking',
  type: 'action',
  unsanitizedApiName: 'confirm-facility-booking',
  osdkMetadata: $osdkMetadata,
};
