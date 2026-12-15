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
  description: "Common governed interface for cloud-itonami/app-itonami-minori under ADR-2608130100 and ADR-0093.",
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

export const objGrowthScoreSnapshot = defineObject({
  apiName: "GrowthScoreSnapshot",
  displayName: "Growth Score Snapshot",
  pluralDisplayName: "Growth Score Snapshots",
  description: "A point-in-time snapshot of the composite social-capital growth score G = 0.35·η + 0.30·adoption + 0.20·capture + 0.15·Φ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compositeScore: dbl(),
    etaValue: dbl(),
    adoptionRate: dbl(),
    captureRate: dbl(),
    phiValue: dbl(),
    snapshotTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorRosterEntry = defineObject({
  apiName: "ActorRosterEntry",
  displayName: "Actor Roster Entry",
  pluralDisplayName: "Actor Roster Entrys",
  description: "An individual actor in the social-capital network with their participation and contribution status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    sosRewardActive: bool(),
    exportVolume: dbl(),
    consumedVolume: dbl(),
    joinedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasureCycleRecord = defineObject({
  apiName: "MeasureCycleRecord",
  displayName: "Measure Cycle Record",
  pluralDisplayName: "Measure Cycle Records",
  description: "A single measure step in the observe-measure-implement-evaluate loop, capturing metrics at a given beat.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleIndex: int(),
    capturedVsAddressableGap: dbl(),
    energyFlowAmplification: dbl(),
    measuredAt: ts(),
    isGapClosing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialActionProposal = defineObject({
  apiName: "SocialActionProposal",
  displayName: "Social Action Proposal",
  pluralDisplayName: "Social Action Proposals",
  description: "A dry-run social action proposed by the react runtime to close a growth lever gap.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetLever: str(),
    proposedDelta: dbl(),
    isDryRun: bool(),
    proposedAt: ts(),
    riskLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValuationArtifact = defineObject({
  apiName: "ValuationArtifact",
  displayName: "Valuation Artifact",
  pluralDisplayName: "Valuation Artifacts",
  description: "A static MAP artifact (ADR-2606261114) that measures where social-capital value could come from.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrReference: str(),
    addressableValue: dbl(),
    somMilestone: dbl(),
    valuationPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReactLoopBeat = defineObject({
  apiName: "ReactLoopBeat",
  displayName: "React Loop Beat",
  pluralDisplayName: "React Loop Beats",
  description: "A single iteration of the minori react loop following observe-measure-implement-evaluate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    beatNumber: int(),
    phase: str(),
    startedAt: ts(),
    completedAt: ts(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScoreSnapshotForRoster = defineLink({
  apiName: "scoreSnapshotForRoster",
  one: {
    object: objGrowthScoreSnapshot,
    metadata: {
      apiName: "rosterEntries",
      displayName: "rosterEntries",
      pluralDisplayName: "rosterEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "scoreSnapshots",
      displayName: "scoreSnapshots",
      pluralDisplayName: "scoreSnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeasureCycleBelongsToBeat = defineLink({
  apiName: "measureCycleBelongsToBeat",
  one: {
    object: objMeasureCycleRecord,
    metadata: {
      apiName: "measureCycles",
      displayName: "measureCycles",
      pluralDisplayName: "measureCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReactLoopBeat,
    metadata: {
      apiName: "reactLoopBeat",
      displayName: "reactLoopBeat",
      pluralDisplayName: "reactLoopBeat",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialActionTargetsLever = defineLink({
  apiName: "socialActionTargetsLever",
  one: {
    object: objSocialActionProposal,
    metadata: {
      apiName: "targetedSnapshots",
      displayName: "targetedSnapshots",
      pluralDisplayName: "targetedSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthScoreSnapshot,
    metadata: {
      apiName: "socialActionProposals",
      displayName: "socialActionProposals",
      pluralDisplayName: "socialActionProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValuationInformsSnapshot = defineLink({
  apiName: "valuationInformsSnapshot",
  one: {
    object: objValuationArtifact,
    metadata: {
      apiName: "informedSnapshots",
      displayName: "informedSnapshots",
      pluralDisplayName: "informedSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthScoreSnapshot,
    metadata: {
      apiName: "valuationArtifacts",
      displayName: "valuationArtifacts",
      pluralDisplayName: "valuationArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRosterEntryParticipatesInAction = defineLink({
  apiName: "rosterEntryParticipatesInAction",
  one: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "participatedActions",
      displayName: "participatedActions",
      pluralDisplayName: "participatedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialActionProposal,
    metadata: {
      apiName: "rosterEntries",
      displayName: "rosterEntries",
      pluralDisplayName: "rosterEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordGrowthSnapshot = defineCreateObjectAction({
  objectType: objGrowthScoreSnapshot,
  apiName: "record-growth-snapshot",
  displayName: "Record Growth Snapshot",
  description: "Persist a new composite growth score snapshot at the current beat.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compositeScore: reqDbl(),
    etaValue: reqDbl(),
    adoptionRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollActorToRoster = defineCreateObjectAction({
  objectType: objActorRosterEntry,
  apiName: "enroll-actor-to-roster",
  displayName: "Enroll Actor to Roster",
  description: "Add a new actor to the social-capital roster and initialize their contribution tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    sosRewardActive: reqBool(),
    exportVolume: reqDbl(),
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
  description: "Run a measurement step capturing current η, adoption, capture, and Φ values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleIndex: reqInt(),
    capturedVsAddressableGap: reqDbl(),
    energyFlowAmplification: reqDbl(),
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
  displayName: "Propose Dry-Run Social Action",
  description: "Generate a dry-run social action proposal targeting a specific growth lever gap.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetLever: reqStr(),
    proposedDelta: reqDbl(),
    isDryRun: reqBool(),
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
  description: "Mark the current beat as completed and initiate the next beat in the react loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    beatNumber: reqInt(),
    phase: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
