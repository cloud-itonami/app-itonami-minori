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
    capturedVsAddressableGap: {
      displayName: 'CapturedVsAddressableGap';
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
    cycleIndex: {
      displayName: 'CycleIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    energyFlowAmplification: {
      displayName: 'EnergyFlowAmplification';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isGapClosing: {
      displayName: 'IsGapClosing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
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
   * Run a measurement step capturing current η, adoption, capture, and Φ values.
   */
  export interface Params {
    readonly capturedVsAddressableGap: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleIndex: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyFlowAmplification: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGapClosing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a measurement step capturing current η, adoption, capture, and Φ values.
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
 * Run a measurement step capturing current η, adoption, capture, and Φ values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capturedVsAddressableGap
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cycleIndex
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} energyFlowAmplification
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGapClosing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMeasureCycle extends ActionDefinition<executeMeasureCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMeasureCycle';
    description: 'Run a measurement step capturing current η, adoption, capture, and Φ values.';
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
