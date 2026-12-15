import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGrowthSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoptionRate: {
      displayName: 'AdoptionRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    captureRate: {
      displayName: 'CaptureRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    compositeScore: {
      displayName: 'CompositeScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    etaValue: {
      displayName: 'EtaValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phiValue: {
      displayName: 'PhiValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Persist a new composite growth score snapshot at the current beat.
   */
  export interface Params {
    readonly adoptionRate: ActionParam.PrimitiveType<'double'>;

    readonly captureRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly compositeScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly etaValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phiValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly snapshotTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Persist a new composite growth score snapshot at the current beat.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGrowthSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGrowthSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Persist a new composite growth score snapshot at the current beat.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} adoptionRate
 * @param {ActionParam.PrimitiveType<"double">} [captureRate]
 * @param {ActionParam.PrimitiveType<"double">} compositeScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} etaValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [phiValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshotTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGrowthSnapshot extends ActionDefinition<recordGrowthSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGrowthSnapshot';
    description: 'Persist a new composite growth score snapshot at the current beat.';
    displayName: 'Record Growth Snapshot';
    modifiedEntities: {
      GrowthScoreSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGrowthSnapshot.ParamsDefinition;
    rid: 'ri.action.record-growth-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-growth-snapshot';

    signatures: recordGrowthSnapshot.Signatures;
  };
  apiName: 'recordGrowthSnapshot';
  type: 'action';
  unsanitizedApiName: 'record-growth-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGrowthSnapshot: recordGrowthSnapshot = {
  apiName: 'recordGrowthSnapshot',
  type: 'action',
  unsanitizedApiName: 'record-growth-snapshot',
  osdkMetadata: $osdkMetadata,
};
