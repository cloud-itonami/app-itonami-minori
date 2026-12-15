import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceReactLoopBeat {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beatNumber: {
      displayName: 'BeatNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phase: {
      displayName: 'Phase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
   * Mark the current beat as completed and initiate the next beat in the react loop.
   */
  export interface Params {
    readonly beatNumber: ActionParam.PrimitiveType<'integer'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phase: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark the current beat as completed and initiate the next beat in the react loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceReactLoopBeat.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceReactLoopBeat.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark the current beat as completed and initiate the next beat in the react loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} beatNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"string">} phase
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceReactLoopBeat extends ActionDefinition<advanceReactLoopBeat.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceReactLoopBeat';
    description: 'Mark the current beat as completed and initiate the next beat in the react loop.';
    displayName: 'Advance React Loop Beat';
    modifiedEntities: {
      ReactLoopBeat: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceReactLoopBeat.ParamsDefinition;
    rid: 'ri.action.advance-react-loop-beat';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-react-loop-beat';

    signatures: advanceReactLoopBeat.Signatures;
  };
  apiName: 'advanceReactLoopBeat';
  type: 'action';
  unsanitizedApiName: 'advance-react-loop-beat';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceReactLoopBeat: advanceReactLoopBeat = {
  apiName: 'advanceReactLoopBeat',
  type: 'action',
  unsanitizedApiName: 'advance-react-loop-beat',
  osdkMetadata: $osdkMetadata,
};
