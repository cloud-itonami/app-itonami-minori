import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeMeasureCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cyclePhase: {
      displayName: 'CyclePhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cycleTimestamp: {
      displayName: 'CycleTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deltaFromBaseline: {
      displayName: 'DeltaFromBaseline';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    metricsCaptured: {
      displayName: 'MetricsCaptured';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Initiate and run a full observe-measure-implement-evaluate cycle, capturing metrics and computing deltas.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cyclePhase: ActionParam.PrimitiveType<'string'>;

    readonly cycleTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deltaFromBaseline: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly metricsCaptured: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate and run a full observe-measure-implement-evaluate cycle, capturing metrics and computing deltas.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeMeasureCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeMeasureCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate and run a full observe-measure-implement-evaluate cycle, capturing metrics and computing deltas.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cyclePhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [cycleTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} deltaFromBaseline
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"integer">} metricsCaptured
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMeasureCycle extends ActionDefinition<executeMeasureCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMeasureCycle';
    description: 'Initiate and run a full observe-measure-implement-evaluate cycle, capturing metrics and computing deltas.';
    displayName: 'Execute Measure Cycle';
    modifiedEntities: {
      MeasureCycleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeMeasureCycle.ParamsDefinition;
    rid: 'ri.action.execute-measure-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-measure-cycle';

    signatures: executeMeasureCycle.Signatures;
  };
  apiName: 'executeMeasureCycle';
  type: 'action';
  unsanitizedApiName: 'execute-measure-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeMeasureCycle: executeMeasureCycle = {
  apiName: 'executeMeasureCycle',
  type: 'action',
  unsanitizedApiName: 'execute-measure-cycle',
  osdkMetadata: $osdkMetadata,
};
