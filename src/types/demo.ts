import type { ModuleSlug } from "./module";

export type DemoSlug =
  | "linear-regression"
  | "decision-tree"
  | "neural-network"
  | "cnn-classifier"
  | "sentiment-analysis"
  | "recommendation-system"
  | "attention-mechanism"
  | "kafka-pipeline"
  | "deployment-simulator";

export interface DemoMeta {
  slug: DemoSlug;
  title: string;
  description: string;
  moduleSlug: ModuleSlug;
  topicSlug: string;
  techStack: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  isAvailable: boolean;
}
