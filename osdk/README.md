<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-minori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-minori-v1`
- **Display Name**: Minori Social-Capital Growth Runtime
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `minoriSocialCapitalGrowthToRepositoryAnchor` -> `gov.RepositoryAnchor`, `minoriSocialCapitalGrowthToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorRosterEntry` (PK: `entityId`) — A participant in the social-capital network tracked by minori, representing an individual agent whose adoption and contribution behavior drives the growth score.
- `GrowthScoreSnapshot` (PK: `entityId`) — An as-of point-in-time record of the composite social-capital growth score G = 0.35·η + 0.30·adoption + 0.20·capture + 0.15·Φ.
- `MeasureCycleRecord` (PK: `entityId`) — A single measurement cycle in the observe-measure-implement-evaluate loop, capturing metrics and deltas for a given beat.
- `ReactLoopBeat` (PK: `entityId`) — A single beat in the react loop that drives continuous adjustment of the growth runtime toward target scores.
- `SocialActionProposal` (PK: `entityId`) — A dry-run proposal for a social action that would influence the growth score, requiring evaluation before execution.
- `ValuationArtifact` (PK: `entityId`) — A static MAP artifact (ADR-2606261114) that measures where social-capital value could come from, serving as the baseline for minori's reactive runtime.
