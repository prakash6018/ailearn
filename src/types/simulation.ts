export type ProblemType =
  | "fraud-detection"
  | "recommendation"
  | "nlp"
  | "vision";

export type DatasetSize = "small" | "medium" | "large" | "enterprise";

export type DeploymentStyle = "batch" | "real-time";

export interface SimulationInput {
  problem: ProblemType;
  datasetSize: DatasetSize;
  deploymentStyle: DeploymentStyle;
}

export interface SimulationOutput {
  architectureDiagram: string;
  scalingExplanation: string;
  monitoringMetrics: MetricData[];
  costPerformance: CostOption[];
}

export interface MetricData {
  name: string;
  value: number;
  unit: string;
  status: "healthy" | "warning" | "critical";
}

export interface CostOption {
  label: string;
  monthlyCost: number;
  latencyMs: number;
  throughputRps: number;
  availability: number;
}
