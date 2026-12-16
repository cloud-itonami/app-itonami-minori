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
    beatSequence: {
      displayName: 'BeatSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    beatTimestamp: {
      displayName: 'BeatTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    responseLatencyMs: {
      displayName: 'ResponseLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    triggerCondition: {
      displayName: 'TriggerCondition';
      multiplicity: false;
      nullable: false;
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
   * Process the next beat in the react loop, adjusting runtime parameters toward growth targets.
   */
  export interface Params {
    readonly beatSequence: ActionParam.PrimitiveType<'integer'>;

    readonly beatTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly responseLatencyMs: ActionParam.PrimitiveType<'integer'>;

    readonly triggerCondition: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Process the next beat in the react loop, adjusting runtime parameters toward growth targets.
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
 * Process the next beat in the react loop, adjusting runtime parameters toward growth targets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} beatSequence
 * @param {ActionParam.PrimitiveType<"timestamp">} [beatTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} responseLatencyMs
 * @param {ActionParam.PrimitiveType<"string">} triggerCondition
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceReactLoopBeat extends ActionDefinition<advanceReactLoopBeat.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceReactLoopBeat';
    description: 'Process the next beat in the react loop, adjusting runtime parameters toward growth targets.';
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
