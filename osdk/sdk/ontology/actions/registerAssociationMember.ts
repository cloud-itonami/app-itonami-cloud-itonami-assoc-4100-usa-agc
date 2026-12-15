import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAssociationMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualDues: {
      displayName: 'AnnualDues';
      multiplicity: false;
      nullable: true;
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
    isGoodStanding: {
      displayName: 'IsGoodStanding';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    memberName: {
      displayName: 'MemberName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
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
   * Registers a new member organization with AGC, establishing membership tier, region, and good-standing status.
   */
  export interface Params {
    readonly annualDues?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGoodStanding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberName: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly regionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new member organization with AGC, establishing membership tier, region, and good-standing status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAssociationMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAssociationMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new member organization with AGC, establishing membership tier, region, and good-standing status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualDues]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGoodStanding]
 * @param {ActionParam.PrimitiveType<"timestamp">} joinedAt
 * @param {ActionParam.PrimitiveType<"string">} memberName
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} [regionCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAssociationMember extends ActionDefinition<registerAssociationMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAssociationMember';
    description: 'Registers a new member organization with AGC, establishing membership tier, region, and good-standing status.';
    displayName: 'Register Association Member';
    modifiedEntities: {
      AssociationMember: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAssociationMember.ParamsDefinition;
    rid: 'ri.action.register-association-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-association-member';

    signatures: registerAssociationMember.Signatures;
  };
  apiName: 'registerAssociationMember';
  type: 'action';
  unsanitizedApiName: 'register-association-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAssociationMember: registerAssociationMember = {
  apiName: 'registerAssociationMember',
  type: 'action',
  unsanitizedApiName: 'register-association-member',
  osdkMetadata: $osdkMetadata,
};
