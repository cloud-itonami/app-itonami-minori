import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeDryRunAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isDryRun: {
      displayName: 'IsDryRun';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proposedDelta: {
      displayName: 'ProposedDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetLever: {
      displayName: 'TargetLever';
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
   * Generate a dry-run social action proposal targeting a specific growth lever gap.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDryRun: ActionParam.PrimitiveType<'boolean'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proposedDelta: ActionParam.PrimitiveType<'double'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetLever: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a dry-run social action proposal targeting a specific growth lever gap.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeDryRunAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeDryRunAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a dry-run social action proposal targeting a specific growth lever gap.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDryRun
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"double">} proposedDelta
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"string">} targetLever
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeDryRunAction extends ActionDefinition<proposeDryRunAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeDryRunAction';
    description: 'Generate a dry-run social action proposal targeting a specific growth lever gap.';
    displayName: 'Propose Dry-Run Social Action';
    modifiedEntities: {
      SocialActionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeDryRunAction.ParamsDefinition;
    rid: 'ri.action.propose-dry-run-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-dry-run-action';

    signatures: proposeDryRunAction.Signatures;
  };
  apiName: 'proposeDryRunAction';
  type: 'action';
  unsanitizedApiName: 'propose-dry-run-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeDryRunAction: proposeDryRunAction = {
  apiName: 'proposeDryRunAction',
  type: 'action',
  unsanitizedApiName: 'propose-dry-run-action',
  osdkMetadata: $osdkMetadata,
};
