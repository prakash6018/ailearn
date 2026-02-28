import type { ModuleSlug } from "./module";

export interface UserProgress {
  completedTopics: CompletedTopic[];
  quizAttempts: QuizAttempt[];
  lastVisitedModule: ModuleSlug | null;
  lastVisitedTopic: string | null;
  startedAt: string;
  lastActiveAt: string;
}

export interface CompletedTopic {
  moduleSlug: ModuleSlug;
  topicSlug: string;
  completedAt: string;
}

export interface QuizAttempt {
  moduleSlug: ModuleSlug;
  topicSlug: string;
  answers: Record<string, string>;
  score: number;
  total: number;
  completedAt: string;
}

export interface ModuleProgress {
  moduleSlug: ModuleSlug;
  totalTopics: number;
  completedTopics: number;
  percentage: number;
  bestQuizScores: Record<string, number>;
  isComplete: boolean;
}
