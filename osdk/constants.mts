export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3314" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.statisticalanalysispractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3314" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-3314 Statistical Analysis Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent statistical and data analysis practice where a robotics-driven intake pipeline processes datasets under a governor-gated actor, producing auditable analysis record" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/statistical-analysis-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DatasetIntakeRecord": "entityId",
  "AnalysisAdvisorOutput": "entityId",
  "GovernorDecisionRecord": "entityId",
  "AuditLedgerEntry": "entityId",
  "ReportPrintJob": "entityId",
  "PracticeOperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-dataset-intake": {
    "objectType": "DatasetIntakeRecord",
    "primaryKey": "entityId"
  },
  "generate-advisor-output": {
    "objectType": "AnalysisAdvisorOutput",
    "primaryKey": "entityId"
  },
  "issue-governor-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "dispatch-report-print-job": {
    "objectType": "ReportPrintJob",
    "primaryKey": "entityId"
  },
  "approve-escalated-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
