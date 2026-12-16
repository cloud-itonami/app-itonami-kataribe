import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommunityChronicle = defineObject({
  apiName: "CommunityChronicle",
  displayName: "Community Chronicle",
  pluralDisplayName: "Community Chronicles",
  description: "Per-community-site quarterly historical record drafted and attested by kataribe actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chronicleTitle: str(),
    communitySiteId: str(),
    quarterLabel: str(),
    draftedAt: ts(),
    isAttested: bool(),
    wordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDoctrineCommentary = defineObject({
  apiName: "DoctrineCommentary",
  displayName: "Doctrine Commentary",
  pluralDisplayName: "Doctrine Commentarys",
  description: "Cross-doctrinal Wellbecoming commentary published through the kataribe press pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commentaryTitle: str(),
    doctrinalTradition: str(),
    publishedAt: ts(),
    isPublished: bool(),
    reviewScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranslationRecord = defineObject({
  apiName: "TranslationRecord",
  displayName: "Translation Record",
  pluralDisplayName: "Translation Records",
  description: "Multilingual translation artifact tracking source-to-target language conversion and attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLanguage: str(),
    targetLanguage: str(),
    sourceObjectId: str(),
    completedAt: ts(),
    isAttested: bool(),
    confidenceScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWhistleblowerReport = defineObject({
  apiName: "WhistleblowerReport",
  displayName: "Whistleblower Report",
  pluralDisplayName: "Whistleblower Reports",
  description: "Confidential report submitted through the chigiri.ipLicenseClaim whistleblower channel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportSummary: str(),
    submittedAt: ts(),
    isAcknowledged: bool(),
    severityLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationChannel = defineObject({
  apiName: "PublicationChannel",
  displayName: "Publication Channel",
  pluralDisplayName: "Publication Channels",
  description: "Distribution channel through which kataribe artifacts are published, governed by consent and channel gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelName: str(),
    channelType: str(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconAttestation = defineObject({
  apiName: "LexiconAttestation",
  displayName: "Lexicon Attestation",
  pluralDisplayName: "Lexicon Attestations",
  description: "Formal attestation record binding a lexicon entry to a validated publication artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconEntryId: str(),
    attestedAt: ts(),
    isAttested: bool(),
    attestationCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkChroniclePublishedOn = defineLink({
  apiName: "chroniclePublishedOn",
  one: {
    object: objCommunityChronicle,
    metadata: {
      apiName: "chronicles",
      displayName: "chronicles",
      pluralDisplayName: "chronicles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationChannel,
    metadata: {
      apiName: "channel",
      displayName: "channel",
      pluralDisplayName: "channel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommentaryPublishedOn = defineLink({
  apiName: "commentaryPublishedOn",
  one: {
    object: objDoctrineCommentary,
    metadata: {
      apiName: "commentaries",
      displayName: "commentaries",
      pluralDisplayName: "commentaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationChannel,
    metadata: {
      apiName: "channelRef2",
      displayName: "channelRef2",
      pluralDisplayName: "channelRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTranslationOf = defineLink({
  apiName: "translationOf",
  one: {
    object: objTranslationRecord,
    metadata: {
      apiName: "translations",
      displayName: "translations",
      pluralDisplayName: "translations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityChronicle,
    metadata: {
      apiName: "sourceChronicle",
      displayName: "sourceChronicle",
      pluralDisplayName: "sourceChronicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttestationFor = defineLink({
  apiName: "attestationFor",
  one: {
    object: objLexiconAttestation,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDoctrineCommentary,
    metadata: {
      apiName: "commentary",
      displayName: "commentary",
      pluralDisplayName: "commentary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportConcerns = defineLink({
  apiName: "reportConcerns",
  one: {
    object: objWhistleblowerReport,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationChannel,
    metadata: {
      apiName: "channelRef5",
      displayName: "channelRef5",
      pluralDisplayName: "channelRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kataribePressTranslationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kataribePressTranslationGovernedRecords",
      displayName: "kataribePressTranslationGovernedRecords",
      pluralDisplayName: "kataribePressTranslationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityChronicle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kataribePressTranslationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kataribePressTranslationDomainItems",
      displayName: "kataribePressTranslationDomainItems",
      pluralDisplayName: "kataribePressTranslationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityChronicle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDraftCommunityChronicle = defineCreateObjectAction({
  objectType: objCommunityChronicle,
  apiName: "draft-community-chronicle",
  displayName: "Draft Community Chronicle",
  description: "Initiate a new quarterly community chronicle draft for a specified community site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chronicleTitle: reqStr(),
    communitySiteId: reqStr(),
    quarterLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDoctrineCommentary = defineCreateObjectAction({
  objectType: objDoctrineCommentary,
  apiName: "publish-doctrine-commentary",
  displayName: "Publish Doctrine Commentary",
  description: "Submit a doctrine commentary for publication through the kataribe press pipeline, subject to consent and channel gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commentaryTitle: reqStr(),
    doctrinalTradition: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteTranslationAttestation = defineCreateObjectAction({
  objectType: objTranslationRecord,
  apiName: "complete-translation-attestation",
  displayName: "Complete Translation Attestation",
  description: "Mark a translation record as formally attested after review completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLanguage: reqStr(),
    targetLanguage: reqStr(),
    sourceObjectId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitWhistleblowerReport = defineCreateObjectAction({
  objectType: objWhistleblowerReport,
  apiName: "submit-whistleblower-report",
  displayName: "Submit Whistleblower Report",
  description: "File a new whistleblower report through the chigiri.ipLicenseClaim channel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportSummary: reqStr(),
    submittedAt: reqTs(),
    isAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivatePublicationChannel = defineCreateObjectAction({
  objectType: objPublicationChannel,
  apiName: "activate-publication-channel",
  displayName: "Activate Publication Channel",
  description: "Activate a publication channel for distribution of kataribe artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channelName: reqStr(),
    channelType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLexiconAttestation = defineCreateObjectAction({
  objectType: objLexiconAttestation,
  apiName: "record-lexicon-attestation",
  displayName: "Record Lexicon Attestation",
  description: "Create a formal attestation binding a lexicon entry to a validated publication artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lexiconEntryId: reqStr(),
    attestedAt: reqTs(),
    isAttested: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
