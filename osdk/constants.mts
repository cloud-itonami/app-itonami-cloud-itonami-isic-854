export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-854" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-854-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vocationaleducationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic854" as const;
export const ONTOLOGY_DISPLAY_NAME = "Vocational Education Administrative Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for administrative coordination of adult vocational and continuing education providers (ISIC Rev.4 class 854), covering enrollment scheduling, facility booking, supply logistics, instructor s" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vocational-education-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnrollmentRecord": "entityId",
  "CourseOffering": "entityId",
  "FacilityBooking": "entityId",
  "SupplyLogisticsItem": "entityId",
  "InstructorShiftProposal": "entityId",
  "SafetyConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-enrollment": {
    "objectType": "EnrollmentRecord",
    "primaryKey": "entityId"
  },
  "approve-instructor-shift": {
    "objectType": "InstructorShiftProposal",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "restock-supply-item": {
    "objectType": "SupplyLogisticsItem",
    "primaryKey": "entityId"
  },
  "confirm-facility-booking": {
    "objectType": "FacilityBooking",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
