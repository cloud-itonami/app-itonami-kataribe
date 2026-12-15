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
  description: "Common governed interface for cloud-itonami/app-itonami-kataribe under ADR-2608130100 and ADR-0093.",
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

export const objCommunityChronicle = defineObject({
  apiName: "CommunityChronicle",
  displayName: "Community Chronicle",
  pluralDisplayName: "Community Chronicles",
  description: "A per-community-site quarterly historical record drafted and attested by kataribe, subject to channel and consent gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    communitySiteId: str(),
    quarterLabel: str(),
    draftedAt: ts(),
    attestedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDoctrineCommentary = defineObject({
  apiName: "DoctrineCommentary",
  displayName: "Doctrine Commentary",
  pluralDisplayName: "Doctrine Commentarys",
  description: "A cross-doctrinal Wellbecoming commentary document published through the kataribe substrate, subject to musubi and Council gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    doctrineReference: str(),
    commentaryTitle: str(),
    draftedAt: ts(),
    publishedAt: ts(),
    isWellbecoming: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranslationRecord = defineObject({
  apiName: "TranslationRecord",
  displayName: "Translation Record",
  pluralDisplayName: "Translation Records",
  description: "A multilingual translation artifact produced by kataribe based on community-need assessment, subject to translation attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLanguage: str(),
    targetLanguage: str(),
    sourceArtifactId: str(),
    translatedAt: ts(),
    isAttested: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWhistleblowerReport = defineObject({
  apiName: "WhistleblowerReport",
  displayName: "Whistleblower Report",
  pluralDisplayName: "Whistleblower Reports",
  description: "A confidential report submitted through the chigiri.ipLicenseClaim whistleblower channel, reviewed under silenKataribeReview lexicon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportCategory: str(),
    submittedAt: ts(),
    isReviewed: bool(),
    reviewOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationChannel = defineObject({
  apiName: "PublicationChannel",
  displayName: "Publication Channel",
  pluralDisplayName: "Publication Channels",
  description: "A registered distribution channel for kataribe artifacts, seeded from registry/channels.seed.edn and governed by consent and signature gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelName: str(),
    channelType: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconAttestation = defineObject({
  apiName: "LexiconAttestation",
  displayName: "Lexicon Attestation",
  pluralDisplayName: "Lexicon Attestations",
  description: "A formal attestation record tied to a specific lexicon (communityChronicleAttestation, translationAttestation, etc.) confirming compliance with governance gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconName: str(),
    attestedBy: str(),
    attestedAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkChroniclePublishedOnChannel = defineLink({
  apiName: "chroniclePublishedOnChannel",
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

export const linkCommentaryAttestedByLexicon = defineLink({
  apiName: "commentaryAttestedByLexicon",
  one: {
    object: objDoctrineCommentary,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconAttestation,
    metadata: {
      apiName: "lexiconAttestation",
      displayName: "lexiconAttestation",
      pluralDisplayName: "lexiconAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTranslationDerivedFromChronicle = defineLink({
  apiName: "translationDerivedFromChronicle",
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

export const linkWhistleblowerReportReviewedByLexicon = defineLink({
  apiName: "whistleblowerReportReviewedByLexicon",
  one: {
    object: objWhistleblowerReport,
    metadata: {
      apiName: "reviewAttestations",
      displayName: "reviewAttestations",
      pluralDisplayName: "reviewAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconAttestation,
    metadata: {
      apiName: "lexiconAttestationRef4",
      displayName: "lexiconAttestationRef4",
      pluralDisplayName: "lexiconAttestationRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommentaryPublishedOnChannel = defineLink({
  apiName: "commentaryPublishedOnChannel",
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
      apiName: "channelRef5",
      displayName: "channelRef5",
      pluralDisplayName: "channelRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftCommunityChronicle = defineCreateObjectAction({
  objectType: objCommunityChronicle,
  apiName: "draft-community-chronicle",
  displayName: "Draft Community Chronicle",
  description: "Initiate a new quarterly community chronicle draft for a specified community site, setting draftedAt and marking isPublished as false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    communitySiteId: reqStr(),
    quarterLabel: reqStr(),
    draftedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestChronicle = defineCreateObjectAction({
  objectType: objCommunityChronicle,
  apiName: "attest-chronicle",
  displayName: "Attest Community Chronicle",
  description: "Apply the communityChronicleAttestation lexicon to a chronicle draft, recording attestedAt and transitioning toward publication eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    communitySiteId: reqStr(),
    quarterLabel: reqStr(),
    draftedAt: reqTs(),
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
  description: "Create a new whistleblower report record through the chigiri.ipLicenseClaim channel, setting submittedAt and isReviewed to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportCategory: reqStr(),
    submittedAt: reqTs(),
    isReviewed: reqBool(),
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
  description: "Finalize and publish a doctrine commentary after passing musubi and Council gates, recording publishedAt and setting isWellbecoming.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    doctrineReference: reqStr(),
    commentaryTitle: reqStr(),
    draftedAt: reqTs(),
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
  description: "Apply the translationAttestation lexicon to a completed translation, recording translatedAt and setting isAttested to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLanguage: reqStr(),
    targetLanguage: reqStr(),
    sourceArtifactId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
