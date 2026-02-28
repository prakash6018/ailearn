"use client";

import { BookOpen, CheckCircle, Trophy, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useProgressContext } from "@/providers/progress-provider";
import { modules } from "@/data/modules";

export function StatsCards() {
  const { progress, getOverallProgress, isHydrated } = useProgressContext();

  const overall = getOverallProgress;
  const modulesStarted = new Set(
    progress.completedTopics.map((ct) => ct.moduleSlug)
  ).size;
  const quizzesTaken = progress.quizAttempts.length;
  const avgScore =
    quizzesTaken > 0
      ? Math.round(
          (progress.quizAttempts.reduce((s, a) => s + a.score, 0) /
            progress.quizAttempts.reduce((s, a) => s + a.total, 0)) *
            100
        )
      : 0;

  const stats = [
    {
      label: "Modules Started",
      value: isHydrated ? modulesStarted : 0,
      total: modules.length,
      icon: BookOpen,
      color: "text-blue-500",
    },
    {
      label: "Topics Completed",
      value: isHydrated ? overall.completed : 0,
      total: overall.total,
      icon: CheckCircle,
      color: "text-emerald-500",
    },
    {
      label: "Quizzes Taken",
      value: isHydrated ? quizzesTaken : 0,
      total: undefined,
      icon: Trophy,
      color: "text-orange-500",
    },
    {
      label: "Avg Quiz Score",
      value: isHydrated ? `${avgScore}%` : "0%",
      total: undefined,
      icon: TrendingUp,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="transition-shadow hover:shadow-md">
          <CardContent className="flex items-center gap-4 p-4">
            <div className={`rounded-lg bg-muted p-2.5 ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {stat.value}
                {stat.total !== undefined && (
                  <span className="text-sm font-normal text-muted-foreground">
                    /{stat.total}
                  </span>
                )}
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
