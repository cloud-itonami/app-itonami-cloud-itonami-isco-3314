import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisorOutput {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    narrativeSummary: {
      displayName: 'NarrativeSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendedMethod: {
      displayName: 'RecommendedMethod';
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
   * Produces an AnalysisAdvisorOutput from a completed dataset intake, invoking the statistical recommendation engine.
   */
  export interface Params {
    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly narrativeSummary: ActionParam.PrimitiveType<'string'>;

    readonly recommendedMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces an AnalysisAdvisorOutput from a completed dataset intake, invoking the statistical recommendation engine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisorOutput.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisorOutput.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces an AnalysisAdvisorOutput from a completed dataset intake, invoking the statistical recommendation engine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} narrativeSummary
 * @param {ActionParam.PrimitiveType<"string">} recommendedMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisorOutput extends ActionDefinition<generateAdvisorOutput.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisorOutput';
    description: 'Produces an AnalysisAdvisorOutput from a completed dataset intake, invoking the statistical recommendation engine.';
    displayName: 'Generate Advisor Output';
    modifiedEntities: {
      AnalysisAdvisorOutput: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisorOutput.ParamsDefinition;
    rid: 'ri.action.generate-advisor-output';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisor-output';

    signatures: generateAdvisorOutput.Signatures;
  };
  apiName: 'generateAdvisorOutput';
  type: 'action';
  unsanitizedApiName: 'generate-advisor-output';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisorOutput: generateAdvisorOutput = {
  apiName: 'generateAdvisorOutput',
  type: 'action',
  unsanitizedApiName: 'generate-advisor-output',
  osdkMetadata: $osdkMetadata,
};
