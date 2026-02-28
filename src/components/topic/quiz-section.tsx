"use client";

import { Trophy, CheckCircle, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuiz } from "@/hooks/use-quiz";
import { useProgressContext } from "@/providers/progress-provider";
import type { Quiz } from "@/types/module";
import type { ModuleSlug } from "@/types/module";
import { cn } from "@/lib/utils";

interface QuizSectionProps {
  quiz: Quiz;
  moduleSlug: ModuleSlug;
  topicSlug: string;
}

export function QuizSection({ quiz, moduleSlug, topicSlug }: QuizSectionProps) {
  const {
    currentQuestion,
    currentIndex,
    total,
    score,
    isComplete,
    showExplanation,
    selectedAnswer,
    isCorrect,
    selectAnswer,
    nextQuestion,
    resetQuiz,
  } = useQuiz(quiz.questions);

  const { saveQuizAttempt } = useProgressContext();

  const handleComplete = () => {
    saveQuizAttempt({
      moduleSlug,
      topicSlug,
      answers: {},
      score,
      total,
      completedAt: new Date().toISOString(),
    });
  };

  if (isComplete) {
    return (
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex flex-col items-center gap-4 py-8">
          <Trophy className="h-12 w-12 text-yellow-500" />
          <h3 className="text-xl font-bold">Quiz Complete!</h3>
          <p className="text-lg">
            You scored{" "}
            <span className="font-bold text-primary">
              {score}/{total}
            </span>
          </p>
          <p className="text-sm text-muted-foreground">
            {score === total
              ? "Perfect score! You've mastered this topic!"
              : score >= total / 2
              ? "Good job! Review the explanations to fill any gaps."
              : "Keep learning! Review the topic and try again."}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={resetQuiz}>
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
              Retry
            </Button>
            <Button size="sm" onClick={handleComplete}>
              Save Score
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!currentQuestion) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-lg">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Quiz
          </span>
          <span className="text-sm font-normal text-muted-foreground">
            {currentIndex + 1} / {total}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-medium">{currentQuestion.question}</p>

        <div className="space-y-2">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedAnswer === option.id;
            const isCorrectOption =
              option.id === currentQuestion.correctOptionId;

            return (
              <button
                key={option.id}
                onClick={() => selectAnswer(option.id)}
                disabled={showExplanation}
                className={cn(
                  "w-full rounded-lg border p-3 text-left text-sm transition-all",
                  showExplanation && isCorrectOption &&
                    "border-emerald-500 bg-emerald-500/10",
                  showExplanation && isSelected && !isCorrectOption &&
                    "border-red-500 bg-red-500/10",
                  !showExplanation &&
                    "hover:border-primary/50 hover:bg-accent",
                  !showExplanation && "cursor-pointer"
                )}
              >
                <div className="flex items-center gap-2">
                  {showExplanation && isCorrectOption && (
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                  )}
                  {showExplanation && isSelected && !isCorrectOption && (
                    <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                  )}
                  <span>
                    <span className="font-medium mr-2">
                      {option.id.toUpperCase()}.
                    </span>
                    {option.text}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div
            className={cn(
              "rounded-lg border p-3 text-sm",
              isCorrect
                ? "border-emerald-500/30 bg-emerald-500/5"
                : "border-orange-500/30 bg-orange-500/5"
            )}
          >
            <p className="font-medium mb-1">
              {isCorrect ? "Correct!" : "Not quite!"}
            </p>
            <p className="text-muted-foreground">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {showExplanation && (
          <Button onClick={nextQuestion} className="w-full">
            {currentIndex + 1 < total ? (
              <>
                Next Question <ArrowRight className="ml-1.5 h-4 w-4" />
              </>
            ) : (
              "See Results"
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
