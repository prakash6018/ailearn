"use client";

import { Brain, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useProgressContext } from "@/providers/progress-provider";
import { useMounted } from "@/hooks/use-mounted";

export function DashboardHero() {
  const { getOverallProgress, progress } = useProgressContext();
  const mounted = useMounted();
  const overall = getOverallProgress;

  const hasStarted = mounted && progress.completedTopics.length > 0;

  return (
    <section className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/5 via-background to-primary/10 px-6 py-10 sm:px-10 sm:py-14">
      <div className="relative z-10 max-w-2xl">
        <div className="mb-4 flex items-center gap-2">
          <Brain className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            AI Journey
          </h1>
        </div>
        <p className="mb-6 text-lg text-muted-foreground">
          From Beginner to Production AI Engineer. Learn machine learning,
          deep learning, NLP, computer vision, and system design through
          interactive demos and hands-on exercises.
        </p>

        {hasStarted ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-lg bg-background/80 px-4 py-2 backdrop-blur">
              <p className="text-sm text-muted-foreground">Your progress</p>
              <p className="text-2xl font-bold">{overall.percentage}%</p>
            </div>
            <Link href={`/modules/${progress.lastVisitedModule ?? "beginner"}`}>
              <Button>
                Continue Learning <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <Link href="/modules/beginner">
            <Button size="lg">
              Start Learning <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        )}
      </div>

      {/* Background decoration */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />
    </section>
  );
}
