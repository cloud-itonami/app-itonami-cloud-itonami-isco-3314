import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3314 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDatasetIntakeRecord = defineObject({
  apiName: "DatasetIntakeRecord",
  displayName: "Dataset Intake Record",
  pluralDisplayName: "Dataset Intake Records",
  description: "A single dataset submission captured by the data-intake robot, tracking provenance, format, and processing state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDescription: str(),
    formatCode: str(),
    rowCount: int(),
    intakeTimestamp: ts(),
    processingComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnalysisAdvisorOutput = defineObject({
  apiName: "AnalysisAdvisorOutput",
  displayName: "Analysis Advisor Output",
  pluralDisplayName: "Analysis Advisor Outputs",
  description: "Statistical recommendation produced by the Analysis Advisor node, including suggested methods and confidence bounds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendedMethod: str(),
    confidenceLevel: dbl(),
    narrativeSummary: str(),
    generatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionRecord = defineObject({
  apiName: "GovernorDecisionRecord",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "A decision made by the StatisticalAnalysisGovernor on whether to commit, hold, or escalate an analysis run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    governorRationale: str(),
    hardConstraintTriggered: bool(),
    decisionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing state transitions and governance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorNodeId: str(),
    payloadHash: str(),
    recordedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReportPrintJob = defineObject({
  apiName: "ReportPrintJob",
  displayName: "Report Print Job",
  pluralDisplayName: "Report Print Jobs",
  description: "A job dispatched to the report-printing robot to produce a physical or digital output of a completed analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    pageCount: int(),
    printStatus: str(),
    dispatchedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeOperatorProfile = defineObject({
  apiName: "PracticeOperatorProfile",
  displayName: "Practice Operator Profile",
  pluralDisplayName: "Practice Operator Profiles",
  description: "Profile of a human operator who can approve escalated analyses or override governor decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    approvalAuthorityLevel: int(),
    activeStatus: bool(),
    lastActiveTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDatasetIntakeToAdvisorOutput = defineLink({
  apiName: "datasetIntakeToAdvisorOutput",
  one: {
    object: objDatasetIntakeRecord,
    metadata: {
      apiName: "advisorOutputs",
      displayName: "advisorOutputs",
      pluralDisplayName: "advisorOutputs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnalysisAdvisorOutput,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorOutputToGovernorDecision = defineLink({
  apiName: "advisorOutputToGovernorDecision",
  one: {
    object: objAnalysisAdvisorOutput,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "evaluatedOutput",
      displayName: "evaluatedOutput",
      pluralDisplayName: "evaluatedOutput",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionToAuditLedgerEntry = defineLink({
  apiName: "governorDecisionToAuditLedgerEntry",
  one: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionToReportPrintJob = defineLink({
  apiName: "governorDecisionToReportPrintJob",
  one: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "printJobs",
      displayName: "printJobs",
      pluralDisplayName: "printJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReportPrintJob,
    metadata: {
      apiName: "authorizingDecision",
      displayName: "authorizingDecision",
      pluralDisplayName: "authorizingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeOperatorToGovernorDecision = defineLink({
  apiName: "practiceOperatorToGovernorDecision",
  one: {
    object: objPracticeOperatorProfile,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "approvingOperator",
      displayName: "approvingOperator",
      pluralDisplayName: "approvingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDatasetIntake = defineCreateObjectAction({
  objectType: objDatasetIntakeRecord,
  apiName: "register-dataset-intake",
  displayName: "Register Dataset Intake",
  description: "Creates a new DatasetIntakeRecord when the robot captures a dataset for processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceDescription: reqStr(),
    formatCode: reqStr(),
    rowCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisorOutput = defineCreateObjectAction({
  objectType: objAnalysisAdvisorOutput,
  apiName: "generate-advisor-output",
  displayName: "Generate Advisor Output",
  description: "Produces an AnalysisAdvisorOutput from a completed dataset intake, invoking the statistical recommendation engine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recommendedMethod: reqStr(),
    confidenceLevel: reqDbl(),
    narrativeSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "issue-governor-decision",
  displayName: "Issue Governor Decision",
  description: "Records a governor decision (commit, hold, escalate, reject) on an analysis run based on advisor output and policy constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    governorRationale: reqStr(),
    hardConstraintTriggered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state-graph transition event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorNodeId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchReportPrintJob = defineCreateObjectAction({
  objectType: objReportPrintJob,
  apiName: "dispatch-report-print-job",
  displayName: "Dispatch Report Print Job",
  description: "Queues a report for printing by the report-printing robot after a governor commit decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    pageCount: reqInt(),
    printStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveEscalatedDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "approve-escalated-decision",
  displayName: "Approve Escalated Decision",
  description: "Allows a PracticeOperatorProfile to approve or override a governor decision that was escalated for human-in-the-loop review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    governorRationale: reqStr(),
    hardConstraintTriggered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
