export const REPO_FULL_NAME = "cloud-itonami/app-itonami-minori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-minori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.minorisocialcapitalgrowth" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMinori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Minori Social-Capital Growth Runtime" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the minori react-runtime that drives social-capital growth scores toward net-giver phase transition via observe-measure-implement-evaluate cycles." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "minoriSocialCapitalGrowthToRepositoryAnchor",
    "fromObject": "ActorRosterEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "minoriSocialCapitalGrowthToCanonicalParent",
    "fromObject": "ActorRosterEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/minori-social-capital-growth-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorRosterEntry": "entityId",
  "GrowthScoreSnapshot": "entityId",
  "MeasureCycleRecord": "entityId",
  "ReactLoopBeat": "entityId",
  "SocialActionProposal": "entityId",
  "ValuationArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enroll-actor-to-roster": {
    "objectType": "ActorRosterEntry",
    "primaryKey": "entityId"
  },
  "execute-measure-cycle": {
    "objectType": "MeasureCycleRecord",
    "primaryKey": "entityId"
  },
  "advance-react-loop-beat": {
    "objectType": "ReactLoopBeat",
    "primaryKey": "entityId"
  },
  "propose-dry-run-action": {
    "objectType": "SocialActionProposal",
    "primaryKey": "entityId"
  },
  "record-growth-snapshot": {
    "objectType": "GrowthScoreSnapshot",
    "primaryKey": "entityId"
  },
  "approve-social-action": {
    "objectType": "SocialActionProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
