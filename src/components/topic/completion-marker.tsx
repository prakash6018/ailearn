"use client";

import { CheckCircle, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgressContext } from "@/providers/progress-provider";
import { useMounted } from "@/hooks/use-mounted";
import type { ModuleSlug } from "@/types/module";

interface CompletionMarkerProps {
  moduleSlug: ModuleSlug;
  topicSlug: string;
}

export function CompletionMarker({
  moduleSlug,
  topicSlug,
}: CompletionMarkerProps) {
  const { isTopicComplete, markTopicComplete } = useProgressContext();
  const mounted = useMounted();

  const completed = mounted && isTopicComplete(moduleSlug, topicSlug);

  return (
    <div className="flex items-center justify-center py-4">
      {completed ? (
        <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-2 text-emerald-600">
          <CheckCircle className="h-5 w-5" />
          <span className="font-medium">Topic Completed!</span>
        </div>
      ) : (
        <Button
          size="lg"
          onClick={() => markTopicComplete(moduleSlug, topicSlug)}
          className="gap-2"
        >
          <Circle className="h-4 w-4" />
          Mark as Complete
        </Button>
      )}
    </div>
  );
}
