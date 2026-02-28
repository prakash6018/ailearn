"use client";

import { useState, useCallback } from "react";
import type { QuizQuestion } from "@/types/module";

interface QuizState {
  currentIndex: number;
  answers: Record<string, string>;
  isComplete: boolean;
  score: number;
  total: number;
  showExplanation: boolean;
  selectedAnswer: string | null;
  isCorrect: boolean | null;
}

export function useQuiz(questions: QuizQuestion[]) {
  const [state, setState] = useState<QuizState>({
    currentIndex: 0,
    answers: {},
    isComplete: false,
    score: 0,
    total: questions.length,
    showExplanation: false,
    selectedAnswer: null,
    isCorrect: null,
  });

  const selectAnswer = useCallback(
    (optionId: string) => {
      if (state.showExplanation) return;
      const question = questions[state.currentIndex];
      const correct = optionId === question.correctOptionId;

      setState((prev) => ({
        ...prev,
        selectedAnswer: optionId,
        isCorrect: correct,
        showExplanation: true,
        answers: { ...prev.answers, [question.id]: optionId },
        score: correct ? prev.score + 1 : prev.score,
      }));
    },
    [state.currentIndex, state.showExplanation, questions]
  );

  const nextQuestion = useCallback(() => {
    setState((prev) => {
      const nextIndex = prev.currentIndex + 1;
      if (nextIndex >= questions.length) {
        return { ...prev, isComplete: true };
      }
      return {
        ...prev,
        currentIndex: nextIndex,
        showExplanation: false,
        selectedAnswer: null,
        isCorrect: null,
      };
    });
  }, [questions.length]);

  const resetQuiz = useCallback(() => {
    setState({
      currentIndex: 0,
      answers: {},
      isComplete: false,
      score: 0,
      total: questions.length,
      showExplanation: false,
      selectedAnswer: null,
      isCorrect: null,
    });
  }, [questions.length]);

  return {
    ...state,
    currentQuestion: questions[state.currentIndex] ?? null,
    selectAnswer,
    nextQuestion,
    resetQuiz,
  };
}
