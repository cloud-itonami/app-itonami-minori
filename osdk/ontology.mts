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

export const objActorRosterEntry = defineObject({
  apiName: "ActorRosterEntry",
  displayName: "Actor Roster Entry",
  pluralDisplayName: "Actor Roster Entrys",
  description: "A participant in the social-capital network tracked by minori, representing an individual agent whose adoption and contribution behavior drives the growth score.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorAlias: str(),
    rosterStatus: str(),
    sosRewardEligible: bool(),
    enrollmentTimestamp: ts(),
    adoptionScore: dbl(),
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

export const objGrowthScoreSnapshot = defineObject({
  apiName: "GrowthScoreSnapshot",
  displayName: "Growth Score Snapshot",
  pluralDisplayName: "Growth Score Snapshots",
  description: "An as-of point-in-time record of the composite social-capital growth score G = 0.35·η + 0.30·adoption + 0.20·capture + 0.15·Φ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compositeScore: dbl(),
    etaRatio: dbl(),
    adoptionFraction: dbl(),
    captureRatio: dbl(),
    phiValue: dbl(),
    snapshotTimestamp: ts(),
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

export const objMeasureCycleRecord = defineObject({
  apiName: "MeasureCycleRecord",
  displayName: "Measure Cycle Record",
  pluralDisplayName: "Measure Cycle Records",
  description: "A single measurement cycle in the observe-measure-implement-evaluate loop, capturing metrics and deltas for a given beat.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cyclePhase: str(),
    metricsCaptured: int(),
    deltaFromBaseline: dbl(),
    cycleTimestamp: ts(),
    isComplete: bool(),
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

export const objReactLoopBeat = defineObject({
  apiName: "ReactLoopBeat",
  displayName: "React Loop Beat",
  pluralDisplayName: "React Loop Beats",
  description: "A single beat in the react loop that drives continuous adjustment of the growth runtime toward target scores.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    beatSequence: int(),
    triggerCondition: str(),
    responseLatencyMs: int(),
    beatTimestamp: ts(),
    isHealthy: bool(),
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

export const objSocialActionProposal = defineObject({
  apiName: "SocialActionProposal",
  displayName: "Social Action Proposal",
  pluralDisplayName: "Social Action Proposals",
  description: "A dry-run proposal for a social action that would influence the growth score, requiring evaluation before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    predictedImpact: dbl(),
    riskLevel: str(),
    proposalTimestamp: ts(),
    isApproved: bool(),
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

export const objValuationArtifact = defineObject({
  apiName: "ValuationArtifact",
  displayName: "Valuation Artifact",
  pluralDisplayName: "Valuation Artifacts",
  description: "A static MAP artifact (ADR-2606261114) that measures where social-capital value could come from, serving as the baseline for minori's reactive runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    valuationPath: str(),
    addressableCount: int(),
    capturedCount: int(),
    artifactTimestamp: ts(),
    isCurrent: bool(),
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

export const linkActorRosterHasGrowthSnapshot = defineLink({
  apiName: "actorRosterHasGrowthSnapshot",
  one: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "growthSnapshots",
      displayName: "growthSnapshots",
      pluralDisplayName: "growthSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthScoreSnapshot,
    metadata: {
      apiName: "actorRosterEntry",
      displayName: "actorRosterEntry",
      pluralDisplayName: "actorRosterEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeasureCycleDrivesReactBeat = defineLink({
  apiName: "measureCycleDrivesReactBeat",
  one: {
    object: objMeasureCycleRecord,
    metadata: {
      apiName: "reactBeats",
      displayName: "reactBeats",
      pluralDisplayName: "reactBeats",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReactLoopBeat,
    metadata: {
      apiName: "measureCycleRecord",
      displayName: "measureCycleRecord",
      pluralDisplayName: "measureCycleRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReactBeatProposesSocialAction = defineLink({
  apiName: "reactBeatProposesSocialAction",
  one: {
    object: objReactLoopBeat,
    metadata: {
      apiName: "socialActionProposals",
      displayName: "socialActionProposals",
      pluralDisplayName: "socialActionProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialActionProposal,
    metadata: {
      apiName: "reactLoopBeat",
      displayName: "reactLoopBeat",
      pluralDisplayName: "reactLoopBeat",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValuationArtifactInformsMeasureCycle = defineLink({
  apiName: "valuationArtifactInformsMeasureCycle",
  one: {
    object: objValuationArtifact,
    metadata: {
      apiName: "measureCycles",
      displayName: "measureCycles",
      pluralDisplayName: "measureCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasureCycleRecord,
    metadata: {
      apiName: "valuationArtifact",
      displayName: "valuationArtifact",
      pluralDisplayName: "valuationArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorRosterContributesToValuation = defineLink({
  apiName: "actorRosterContributesToValuation",
  one: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "valuationArtifacts",
      displayName: "valuationArtifacts",
      pluralDisplayName: "valuationArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValuationArtifact,
    metadata: {
      apiName: "actorRosterEntry",
      displayName: "actorRosterEntry",
      pluralDisplayName: "actorRosterEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "minoriSocialCapitalGrowthToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "minoriSocialCapitalGrowthGovernedRecords",
      displayName: "minoriSocialCapitalGrowthGovernedRecords",
      pluralDisplayName: "minoriSocialCapitalGrowthGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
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
  apiName: "minoriSocialCapitalGrowthToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "minoriSocialCapitalGrowthDomainItems",
      displayName: "minoriSocialCapitalGrowthDomainItems",
      pluralDisplayName: "minoriSocialCapitalGrowthDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEnrollActorToRoster = defineCreateObjectAction({
  objectType: objActorRosterEntry,
  apiName: "enroll-actor-to-roster",
  displayName: "Enroll Actor to Roster",
  description: "Enroll a new actor into the social-capital roster, setting initial adoption score and eligibility flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorAlias: reqStr(),
    rosterStatus: reqStr(),
    sosRewardEligible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMeasureCycle = defineCreateObjectAction({
  objectType: objMeasureCycleRecord,
  apiName: "execute-measure-cycle",
  displayName: "Execute Measure Cycle",
  description: "Initiate and run a full observe-measure-implement-evaluate cycle, capturing metrics and computing deltas.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cyclePhase: reqStr(),
    metricsCaptured: reqInt(),
    deltaFromBaseline: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceReactLoopBeat = defineCreateObjectAction({
  objectType: objReactLoopBeat,
  apiName: "advance-react-loop-beat",
  displayName: "Advance React Loop Beat",
  description: "Process the next beat in the react loop, adjusting runtime parameters toward growth targets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    beatSequence: reqInt(),
    triggerCondition: reqStr(),
    responseLatencyMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeDryRunAction = defineCreateObjectAction({
  objectType: objSocialActionProposal,
  apiName: "propose-dry-run-action",
  displayName: "Propose Dry-Run Action",
  description: "Create a dry-run social action proposal with predicted impact and risk assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    predictedImpact: reqDbl(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGrowthSnapshot = defineCreateObjectAction({
  objectType: objGrowthScoreSnapshot,
  apiName: "record-growth-snapshot",
  displayName: "Record Growth Snapshot",
  description: "Persist an as-of growth history snapshot computing the composite G score from current levers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compositeScore: reqDbl(),
    etaRatio: reqDbl(),
    adoptionFraction: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSocialAction = defineCreateObjectAction({
  objectType: objSocialActionProposal,
  apiName: "approve-social-action",
  displayName: "Approve Social Action",
  description: "Approve a dry-run social action proposal for execution, transitioning it from proposed to approved state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    predictedImpact: reqDbl(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
