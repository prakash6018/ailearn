"use client";

import { useCallback, useMemo } from "react";
import { useLocalStorage } from "./use-local-storage";
import type { UserProgress, QuizAttempt, ModuleProgress } from "@/types/progress";
import type { ModuleSlug } from "@/types/module";
import { modules } from "@/data/modules";

const STORAGE_KEY = "ai-journey-progress";

const defaultProgress: UserProgress = {
  completedTopics: [],
  quizAttempts: [],
  lastVisitedModule: null,
  lastVisitedTopic: null,
  startedAt: new Date().toISOString(),
  lastActiveAt: new Date().toISOString(),
};

export function useProgress() {
  const [progress, setProgress, isHydrated] = useLocalStorage<UserProgress>(
    STORAGE_KEY,
    defaultProgress
  );

  const markTopicComplete = useCallback(
    (moduleSlug: ModuleSlug, topicSlug: string) => {
      setProgress((prev) => {
        const alreadyComplete = prev.completedTopics.some(
          (ct) => ct.moduleSlug === moduleSlug && ct.topicSlug === topicSlug
        );
        if (alreadyComplete) return prev;
        return {
          ...prev,
          completedTopics: [
            ...prev.completedTopics,
            {
              moduleSlug,
              topicSlug,
              completedAt: new Date().toISOString(),
            },
          ],
          lastActiveAt: new Date().toISOString(),
        };
      });
    },
    [setProgress]
  );

  const isTopicComplete = useCallback(
    (moduleSlug: ModuleSlug, topicSlug: string) => {
      return progress.completedTopics.some(
        (ct) => ct.moduleSlug === moduleSlug && ct.topicSlug === topicSlug
      );
    },
    [progress.completedTopics]
  );

  const saveQuizAttempt = useCallback(
    (attempt: QuizAttempt) => {
      setProgress((prev) => ({
        ...prev,
        quizAttempts: [...prev.quizAttempts, attempt],
        lastActiveAt: new Date().toISOString(),
      }));
    },
    [setProgress]
  );

  const getBestQuizScore = useCallback(
    (moduleSlug: ModuleSlug, topicSlug: string): number | null => {
      const attempts = progress.quizAttempts.filter(
        (a) => a.moduleSlug === moduleSlug && a.topicSlug === topicSlug
      );
      if (attempts.length === 0) return null;
      return Math.max(...attempts.map((a) => a.score));
    },
    [progress.quizAttempts]
  );

  const getModuleProgress = useCallback(
    (moduleSlug: ModuleSlug): ModuleProgress => {
      const mod = modules.find((m) => m.slug === moduleSlug);
      const totalTopics = mod?.topics.length ?? 0;
      const completedTopics = progress.completedTopics.filter(
        (ct) => ct.moduleSlug === moduleSlug
      ).length;

      const bestQuizScores: Record<string, number> = {};
      if (mod) {
        for (const topic of mod.topics) {
          const best = getBestQuizScore(moduleSlug, topic.slug);
          if (best !== null) bestQuizScores[topic.slug] = best;
        }
      }

      return {
        moduleSlug,
        totalTopics,
        completedTopics,
        percentage: totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0,
        bestQuizScores,
        isComplete: totalTopics > 0 && completedTopics >= totalTopics,
      };
    },
    [progress.completedTopics, getBestQuizScore]
  );

  const getOverallProgress = useMemo(() => {
    const totalTopics = modules.reduce((sum, m) => sum + m.topics.length, 0);
    const completed = progress.completedTopics.length;
    return {
      completed,
      total: totalTopics,
      percentage: totalTopics > 0 ? Math.round((completed / totalTopics) * 100) : 0,
    };
  }, [progress.completedTopics]);

  const setLastVisited = useCallback(
    (moduleSlug: ModuleSlug, topicSlug: string) => {
      setProgress((prev) => ({
        ...prev,
        lastVisitedModule: moduleSlug,
        lastVisitedTopic: topicSlug,
        lastActiveAt: new Date().toISOString(),
      }));
    },
    [setProgress]
  );

  const resetProgress = useCallback(() => {
    setProgress({
      ...defaultProgress,
      startedAt: new Date().toISOString(),
      lastActiveAt: new Date().toISOString(),
    });
  }, [setProgress]);

  return {
    progress,
    isHydrated,
    markTopicComplete,
    isTopicComplete,
    saveQuizAttempt,
    getBestQuizScore,
    getModuleProgress,
    getOverallProgress,
    setLastVisited,
    resetProgress,
  };
}
