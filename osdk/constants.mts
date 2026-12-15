export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-4100-usa-agc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-41-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.agcconstructionrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc4100UsaAg" as const;
export const ONTOLOGY_DISPLAY_NAME = "AGC Construction Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Associated General Contractors of America (AGC) industry rule and best-practices catalog aligned to ISIC 4100 (construction of buildings), governing compliance facts, association rule" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/agc-construction-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationRule": "entityId",
  "ComplianceFact": "entityId",
  "AuditLedgerEntry": "entityId",
  "IndustryClassification": "entityId",
  "AssociationMember": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-association-rule": {
    "objectType": "AssociationRule",
    "primaryKey": "entityId"
  },
  "assert-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "retire-rule": {
    "objectType": "AssociationRule",
    "primaryKey": "entityId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "register-association-member": {
    "objectType": "AssociationMember",
    "primaryKey": "entityId"
  },
  "issue-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
