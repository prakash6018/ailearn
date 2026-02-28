export type ModuleSlug =
  | "beginner"
  | "machine-learning"
  | "deep-learning"
  | "nlp"
  | "computer-vision"
  | "recommendation-systems"
  | "llms"
  | "data-engineering"
  | "mlops"
  | "production-ai";

export interface Module {
  slug: ModuleSlug;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  order: number;
  color: string;
  prerequisites: ModuleSlug[];
  topics: Topic[];
  estimatedHours: number;
}

export interface Topic {
  slug: string;
  title: string;
  order: number;
  sections: TopicSection[];
  quiz: Quiz;
  relatedDemoSlug?: string;
}

export interface TopicSection {
  type:
    | "explanation"
    | "daily-example"
    | "diagram"
    | "code-example"
    | "exercise"
    | "industry-use-case"
    | "interactive-demo";
  title: string;
  content: string;
  metadata?: Record<string, unknown>;
}

export interface DiagramMetadata {
  mermaidCode: string;
  caption: string;
}

export interface CodeExampleMetadata {
  language: string;
  code: string;
  filename?: string;
}

export interface ExerciseMetadata {
  prompt: string;
  hints: string[];
  sampleSolution: string;
  solutionLanguage: string;
}

export interface Quiz {
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizOption {
  id: string;
  text: string;
}
