import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchReportPrintJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedTimestamp: {
      displayName: 'DispatchedTimestamp';
      multiplicity: false;
      nullable: true;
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
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    printStatus: {
      displayName: 'PrintStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTitle: {
      displayName: 'ReportTitle';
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
   * Queues a report for printing by the report-printing robot after a governor commit decision.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pageCount: ActionParam.PrimitiveType<'integer'>;

    readonly printStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Queues a report for printing by the report-printing robot after a governor commit decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchReportPrintJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchReportPrintJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Queues a report for printing by the report-printing robot after a governor commit decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} pageCount
 * @param {ActionParam.PrimitiveType<"string">} printStatus
 * @param {ActionParam.PrimitiveType<"string">} reportTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchReportPrintJob extends ActionDefinition<dispatchReportPrintJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchReportPrintJob';
    description: 'Queues a report for printing by the report-printing robot after a governor commit decision.';
    displayName: 'Dispatch Report Print Job';
    modifiedEntities: {
      ReportPrintJob: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchReportPrintJob.ParamsDefinition;
    rid: 'ri.action.dispatch-report-print-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-report-print-job';

    signatures: dispatchReportPrintJob.Signatures;
  };
  apiName: 'dispatchReportPrintJob';
  type: 'action';
  unsanitizedApiName: 'dispatch-report-print-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchReportPrintJob: dispatchReportPrintJob = {
  apiName: 'dispatchReportPrintJob',
  type: 'action',
  unsanitizedApiName: 'dispatch-report-print-job',
  osdkMetadata: $osdkMetadata,
};
