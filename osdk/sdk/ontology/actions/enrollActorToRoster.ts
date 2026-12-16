import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollActorToRoster {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorAlias: {
      displayName: 'ActorAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adoptionScore: {
      displayName: 'AdoptionScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    enrollmentTimestamp: {
      displayName: 'EnrollmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    rosterStatus: {
      displayName: 'RosterStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sosRewardEligible: {
      displayName: 'SosRewardEligible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Enroll a new actor into the social-capital roster, setting initial adoption score and eligibility flags.
   */
  export interface Params {
    readonly actorAlias: ActionParam.PrimitiveType<'string'>;

    readonly adoptionScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rosterStatus: ActionParam.PrimitiveType<'string'>;

    readonly sosRewardEligible: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enroll a new actor into the social-capital roster, setting initial adoption score and eligibility flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollActorToRoster.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollActorToRoster.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enroll a new actor into the social-capital roster, setting initial adoption score and eligibility flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorAlias
 * @param {ActionParam.PrimitiveType<"double">} [adoptionScore]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enrollmentTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} rosterStatus
 * @param {ActionParam.PrimitiveType<"boolean">} sosRewardEligible
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollActorToRoster extends ActionDefinition<enrollActorToRoster.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollActorToRoster';
    description: 'Enroll a new actor into the social-capital roster, setting initial adoption score and eligibility flags.';
    displayName: 'Enroll Actor to Roster';
    modifiedEntities: {
      ActorRosterEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollActorToRoster.ParamsDefinition;
    rid: 'ri.action.enroll-actor-to-roster';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-actor-to-roster';

    signatures: enrollActorToRoster.Signatures;
  };
  apiName: 'enrollActorToRoster';
  type: 'action';
  unsanitizedApiName: 'enroll-actor-to-roster';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollActorToRoster: enrollActorToRoster = {
  apiName: 'enrollActorToRoster',
  type: 'action',
  unsanitizedApiName: 'enroll-actor-to-roster',
  osdkMetadata: $osdkMetadata,
};
