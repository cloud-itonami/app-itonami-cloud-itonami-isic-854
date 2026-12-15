import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-854 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEnrollmentRecord = defineObject({
  apiName: "EnrollmentRecord",
  displayName: "Enrollment Record",
  pluralDisplayName: "Enrollment Records",
  description: "A verified enrollment entry for a learner in a vocational course offering, re-derived from the identity store and never self-reported.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    learnerIdentityRef: str(),
    courseOfferingRef: str(),
    enrollmentStatus: str(),
    enrolledAt: ts(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCourseOffering = defineObject({
  apiName: "CourseOffering",
  displayName: "Course Offering",
  pluralDisplayName: "Course Offerings",
  description: "A scheduled vocational course or skill-training session offered by a provider, used for enrollment and scheduling coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    offeringCode: str(),
    sessionTitle: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    maxCapacity: int(),
    currentEnrollmentCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityBooking = defineObject({
  apiName: "FacilityBooking",
  displayName: "Facility Booking",
  pluralDisplayName: "Facility Bookings",
  description: "A reservation of a training facility or classroom for a course offering or administrative event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    bookingStart: ts(),
    bookingEnd: ts(),
    courseOfferingRef: str(),
    confirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyLogisticsItem = defineObject({
  apiName: "SupplyLogisticsItem",
  displayName: "Supply Logistics Item",
  pluralDisplayName: "Supply Logistics Items",
  description: "A tracked supply or material item required for course delivery or facility operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    quantity: int(),
    unitCost: dbl(),
    reorderThreshold: int(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstructorShiftProposal = defineObject({
  apiName: "InstructorShiftProposal",
  displayName: "Instructor Shift Proposal",
  pluralDisplayName: "Instructor Shift Proposals",
  description: "An administrative proposal for an instructor shift assignment, always in :propose state and subject to governor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instructorRef: str(),
    proposedShiftStart: ts(),
    proposedShiftEnd: ts(),
    courseOfferingRef: str(),
    proposalState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "An administrative flag raised when a safety concern is identified during coordination operations, routed for review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    severityLevel: str(),
    flaggedAt: ts(),
    relatedCourseOfferingRef: str(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEnrollmentForCourseOffering = defineLink({
  apiName: "enrollmentForCourseOffering",
  one: {
    object: objEnrollmentRecord,
    metadata: {
      apiName: "enrollments",
      displayName: "enrollments",
      pluralDisplayName: "enrollments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourseOffering,
    metadata: {
      apiName: "courseOffering",
      displayName: "courseOffering",
      pluralDisplayName: "courseOffering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityBookingForCourseOffering = defineLink({
  apiName: "facilityBookingForCourseOffering",
  one: {
    object: objFacilityBooking,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourseOffering,
    metadata: {
      apiName: "courseOfferingRef2",
      displayName: "courseOfferingRef2",
      pluralDisplayName: "courseOfferingRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstructorShiftForCourseOffering = defineLink({
  apiName: "instructorShiftForCourseOffering",
  one: {
    object: objInstructorShiftProposal,
    metadata: {
      apiName: "shiftProposals",
      displayName: "shiftProposals",
      pluralDisplayName: "shiftProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourseOffering,
    metadata: {
      apiName: "courseOfferingRef3",
      displayName: "courseOfferingRef3",
      pluralDisplayName: "courseOfferingRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernForCourseOffering = defineLink({
  apiName: "safetyConcernForCourseOffering",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourseOffering,
    metadata: {
      apiName: "courseOfferingRef4",
      displayName: "courseOfferingRef4",
      pluralDisplayName: "courseOfferingRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyItemForFacilityBooking = defineLink({
  apiName: "supplyItemForFacilityBooking",
  one: {
    object: objSupplyLogisticsItem,
    metadata: {
      apiName: "supplyItems",
      displayName: "supplyItems",
      pluralDisplayName: "supplyItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityBooking,
    metadata: {
      apiName: "facilityBooking",
      displayName: "facilityBooking",
      pluralDisplayName: "facilityBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionConfirmEnrollment = defineCreateObjectAction({
  objectType: objEnrollmentRecord,
  apiName: "confirm-enrollment",
  displayName: "Confirm Enrollment",
  description: "Confirms a pending enrollment after governor verification of the learner identity from the store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    learnerIdentityRef: reqStr(),
    courseOfferingRef: reqStr(),
    enrollmentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveInstructorShift = defineCreateObjectAction({
  objectType: objInstructorShiftProposal,
  apiName: "approve-instructor-shift",
  displayName: "Approve Instructor Shift",
  description: "Approves a proposed instructor shift assignment after passing all three governor checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instructorRef: reqStr(),
    proposedShiftStart: reqTs(),
    proposedShiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Creates a new safety concern flag linked to a course offering for administrative review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockSupplyItem = defineCreateObjectAction({
  objectType: objSupplyLogisticsItem,
  apiName: "restock-supply-item",
  displayName: "Restock Supply Item",
  description: "Updates the stock quantity and restock timestamp for a supply logistics item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmFacilityBooking = defineCreateObjectAction({
  objectType: objFacilityBooking,
  apiName: "confirm-facility-booking",
  displayName: "Confirm Facility Booking",
  description: "Confirms a facility booking reservation for a course offering or administrative event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    bookingStart: reqTs(),
    bookingEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
