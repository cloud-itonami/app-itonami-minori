import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActorRosterEntry } from './ActorRosterEntry.js';
import type { SocialActionProposal } from './SocialActionProposal.js';
import type { ValuationArtifact } from './ValuationArtifact.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GrowthScoreSnapshot {
  export type PropertyKeys =
    | 'adoptionRate'
    | 'captureRate'
    | 'compositeScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'etaValue'
    | 'executionMode'
    | 'governanceStatus'
    | 'phiValue'
    | 'snapshotTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly rosterEntries: ActorRosterEntry.ObjectSet;
    readonly socialActionProposals: $SingleLinkAccessor<SocialActionProposal>;
    readonly valuationArtifacts: $SingleLinkAccessor<ValuationArtifact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdoptionRate'
     */
    readonly adoptionRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaptureRate'
     */
    readonly captureRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompositeScore'
     */
    readonly compositeScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EtaValue'
     */
    readonly etaValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhiValue'
     */
    readonly phiValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotTimestamp'
     */
    readonly snapshotTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GrowthScoreSnapshot, GrowthScoreSnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GrowthScoreSnapshot.Props = keyof GrowthScoreSnapshot.Props,
  > = $Osdk.Instance<GrowthScoreSnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GrowthScoreSnapshot.Props = keyof GrowthScoreSnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GrowthScoreSnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GrowthScoreSnapshot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GrowthScoreSnapshot.ObjectSet;
    props: GrowthScoreSnapshot.Props;
    linksType: GrowthScoreSnapshot.Links;
    strictProps: GrowthScoreSnapshot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GrowthScoreSnapshot';
    description: 'A point-in-time snapshot of the composite social-capital growth score G = 0.35·η + 0.30·adoption + 0.20·capture + 0.15·Φ.';
    displayName: 'Growth Score Snapshot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      rosterEntries: $ObjectMetadata.Link<ActorRosterEntry, true>;
      socialActionProposals: $ObjectMetadata.Link<SocialActionProposal, false>;
      valuationArtifacts: $ObjectMetadata.Link<ValuationArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdoptionRate'
       */
      adoptionRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaptureRate'
       */
      captureRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompositeScore'
       */
      compositeScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EtaValue'
       */
      etaValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhiValue'
       */
      phiValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotTimestamp'
       */
      snapshotTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GrowthScoreSnapshot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GrowthScoreSnapshot = {
  type: 'object',
  apiName: 'GrowthScoreSnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GrowthScoreSnapshot',
  },
} satisfies GrowthScoreSnapshot & { internalDoNotUseMetadata: { rid: string } } as GrowthScoreSnapshot;
