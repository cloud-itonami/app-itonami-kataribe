export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kataribe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kataribe-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kataribepresspublishingtranslation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKataribe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kataribe Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kataribe (語部) religious-corp press, publishing, and translation substrate within the Tamaki artificial organism, governing community chronicles, doctrine commentary, multilingual tran" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kataribe-press-publishing-translation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommunityChronicle": "entityId",
  "DoctrineCommentary": "entityId",
  "TranslationRecord": "entityId",
  "WhistleblowerReport": "entityId",
  "PublicationChannel": "entityId",
  "LexiconAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-community-chronicle": {
    "objectType": "CommunityChronicle",
    "primaryKey": "entityId"
  },
  "attest-chronicle": {
    "objectType": "CommunityChronicle",
    "primaryKey": "entityId"
  },
  "submit-whistleblower-report": {
    "objectType": "WhistleblowerReport",
    "primaryKey": "entityId"
  },
  "publish-doctrine-commentary": {
    "objectType": "DoctrineCommentary",
    "primaryKey": "entityId"
  },
  "complete-translation-attestation": {
    "objectType": "TranslationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
