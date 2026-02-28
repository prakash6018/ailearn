"use client";

import {
  Brain, Layers, MessageSquare, Eye, Star,
  Sparkles, Database, Settings, Rocket, GraduationCap,
  Check,
} from "lucide-react";
import { useProgressContext } from "@/providers/progress-provider";
import { modules } from "@/data/modules";
import { useMounted } from "@/hooks/use-mounted";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain, Layers, MessageSquare, Eye, Star,
  Sparkles, Database, Settings, Rocket, GraduationCap,
};

const colorActive: Record<string, string> = {
  emerald: "bg-emerald-500 text-white",
  blue: "bg-blue-500 text-white",
  purple: "bg-purple-500 text-white",
  orange: "bg-orange-500 text-white",
  pink: "bg-pink-500 text-white",
  yellow: "bg-yellow-500 text-white",
  red: "bg-red-500 text-white",
  cyan: "bg-cyan-500 text-white",
  indigo: "bg-indigo-500 text-white",
  teal: "bg-teal-500 text-white",
};

export function LearningPath() {
  const { getModuleProgress } = useProgressContext();
  const mounted = useMounted();

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">Learning Path</h2>
      <div className="flex items-center gap-1 overflow-x-auto pb-2">
        {modules.map((mod, i) => {
          const Icon = iconMap[mod.icon] ?? Brain;
          const progress = mounted ? getModuleProgress(mod.slug) : null;
          const isComplete = progress?.isComplete ?? false;

          return (
            <div key={mod.slug} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                    isComplete
                      ? colorActive[mod.color]
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isComplete ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </div>
                <span className="max-w-[60px] truncate text-center text-[10px] text-muted-foreground">
                  {mod.shortTitle}
                </span>
              </div>
              {i < modules.length - 1 && (
                <div className="mx-1 mt-[-14px] h-0.5 w-6 bg-border" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
