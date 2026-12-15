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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-4100-usa-agc under ADR-2608130100 and ADR-0093.",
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

export const objAssociationRule = defineObject({
  apiName: "AssociationRule",
  displayName: "Association Rule",
  pluralDisplayName: "Association Rules",
  description: "A single compliance or best-practice rule published by AGC for the construction industry under ISIC 4100.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    isicCode: str(),
    effectiveDate: ts(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An atomic, auditable fact asserting compliance or non-compliance against a specific association rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factAssertion: str(),
    evidenceRef: str(),
    assertedAt: ts(),
    assertedBy: str(),
    confidenceScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only ledger entry recording a state change or governance action within the rule catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryClassification = defineObject({
  apiName: "IndustryClassification",
  displayName: "Industry Classification",
  pluralDisplayName: "Industry Classifications",
  description: "An ISIC-based industry classification node used to scope and categorize association rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    classificationLabel: str(),
    parentCode: str(),
    hierarchyLevel: int(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "A member organization or entity registered with AGC that is subject to the rule catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipTier: str(),
    joinedAt: ts(),
    isGoodStanding: bool(),
    annualDues: dbl(),
    regionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePolicy = defineObject({
  apiName: "GovernancePolicy",
  displayName: "Governance Policy",
  pluralDisplayName: "Governance Policys",
  description: "A high-level governance policy that constrains how rules are created, reviewed, and retired within the catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyDescription: str(),
    reviewIntervalDays: int(),
    enforcementLevel: str(),
    issuedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleCoversClassification = defineLink({
  apiName: "ruleCoversClassification",
  one: {
    object: objAssociationRule,
    metadata: {
      apiName: "coveredClassifications",
      displayName: "coveredClassifications",
      pluralDisplayName: "coveredClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassification,
    metadata: {
      apiName: "coveringRules",
      displayName: "coveringRules",
      pluralDisplayName: "coveringRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFactAssertsRule = defineLink({
  apiName: "factAssertsRule",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "assertedRules",
      displayName: "assertedRules",
      pluralDisplayName: "assertedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "assertingFacts",
      displayName: "assertingFacts",
      pluralDisplayName: "assertingFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsAction = defineLink({
  apiName: "ledgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedRules",
      displayName: "recordedRules",
      pluralDisplayName: "recordedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "subjectRules",
      displayName: "subjectRules",
      pluralDisplayName: "subjectRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsRule = defineLink({
  apiName: "policyGovernsRule",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "governedRules",
      displayName: "governedRules",
      pluralDisplayName: "governedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishAssociationRule = defineCreateObjectAction({
  objectType: objAssociationRule,
  apiName: "publish-association-rule",
  displayName: "Publish Association Rule",
  description: "Creates or updates an association rule in the catalog, transitioning its review status and emitting an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "assert-compliance-fact",
  displayName: "Assert Compliance Fact",
  description: "Records a new compliance fact assertion against a specific association rule, linking evidence and setting the verification flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factAssertion: reqStr(),
    evidenceRef: reqStr(),
    assertedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireRule = defineCreateObjectAction({
  objectType: objAssociationRule,
  apiName: "retire-rule",
  displayName: "Retire Rule",
  description: "Marks an association rule as retired, preventing new compliance facts from being asserted against it while preserving historical records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Sets the isVerified flag on a compliance fact after independent review, recording the verification in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factAssertion: reqStr(),
    evidenceRef: reqStr(),
    assertedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAssociationMember = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "register-association-member",
  displayName: "Register Association Member",
  description: "Registers a new member organization with AGC, establishing membership tier, region, and good-standing status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    membershipTier: reqStr(),
    joinedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernancePolicy = defineCreateObjectAction({
  objectType: objGovernancePolicy,
  apiName: "issue-governance-policy",
  displayName: "Issue Governance Policy",
  description: "Issues a new governance policy that constrains rule lifecycle management, setting review intervals and enforcement levels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyDescription: reqStr(),
    reviewIntervalDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
