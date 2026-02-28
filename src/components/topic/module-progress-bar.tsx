"use client";

import { Progress } from "@/components/ui/progress";
import { useProgressContext } from "@/providers/progress-provider";
import { useMounted } from "@/hooks/use-mounted";
import type { ModuleSlug } from "@/types/module";

export function ModuleProgressBar({ moduleSlug }: { moduleSlug: ModuleSlug }) {
  const { getModuleProgress } = useProgressContext();
  const mounted = useMounted();
  const progress = getModuleProgress(moduleSlug);

  if (!mounted) return null;

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between text-sm mb-1">
        <span className="text-muted-foreground">
          {progress.completedTopics} of {progress.totalTopics} completed
        </span>
        <span className="font-medium">{progress.percentage}%</span>
      </div>
      <Progress value={progress.percentage} className="h-2" />
    </div>
  );
}
