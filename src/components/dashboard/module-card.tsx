"use client";

import Link from "next/link";
import {
  Brain, Layers, MessageSquare, Eye, Star,
  Sparkles, Database, Settings, Rocket, GraduationCap,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useProgressContext } from "@/providers/progress-provider";
import type { Module } from "@/types/module";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain, Layers, MessageSquare, Eye, Star,
  Sparkles, Database, Settings, Rocket, GraduationCap,
};

const colorMap: Record<string, string> = {
  emerald: "from-emerald-500/10 to-emerald-500/5 border-emerald-500/20",
  blue: "from-blue-500/10 to-blue-500/5 border-blue-500/20",
  purple: "from-purple-500/10 to-purple-500/5 border-purple-500/20",
  orange: "from-orange-500/10 to-orange-500/5 border-orange-500/20",
  pink: "from-pink-500/10 to-pink-500/5 border-pink-500/20",
  yellow: "from-yellow-500/10 to-yellow-500/5 border-yellow-500/20",
  red: "from-red-500/10 to-red-500/5 border-red-500/20",
  cyan: "from-cyan-500/10 to-cyan-500/5 border-cyan-500/20",
  indigo: "from-indigo-500/10 to-indigo-500/5 border-indigo-500/20",
  teal: "from-teal-500/10 to-teal-500/5 border-teal-500/20",
};

const iconColorMap: Record<string, string> = {
  emerald: "text-emerald-500",
  blue: "text-blue-500",
  purple: "text-purple-500",
  orange: "text-orange-500",
  pink: "text-pink-500",
  yellow: "text-yellow-500",
  red: "text-red-500",
  cyan: "text-cyan-500",
  indigo: "text-indigo-500",
  teal: "text-teal-500",
};

export function ModuleCard({ module }: { module: Module }) {
  const { getModuleProgress, isHydrated } = useProgressContext();
  const progress = getModuleProgress(module.slug);
  const Icon = iconMap[module.icon] ?? Brain;

  const content = (
    <Card
      className={`group relative overflow-hidden border bg-gradient-to-br transition-all hover:shadow-lg hover:-translate-y-0.5 ${
        colorMap[module.color] ?? ""
      }`}
    >
      <CardHeader className="flex flex-row items-start gap-3 pb-2">
        <div
          className={`rounded-lg bg-background p-2 shadow-sm ${
            iconColorMap[module.color] ?? ""
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 space-y-1">
          <h3 className="font-semibold leading-tight text-sm">
            {module.shortTitle}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {module.description}
          </p>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
          <span>
            {module.topics.length} topic{module.topics.length !== 1 ? "s" : ""}
          </span>
          {isHydrated && progress.percentage > 0 && (
            <span className="font-medium">{progress.percentage}%</span>
          )}
        </div>
        <Progress
          value={isHydrated ? progress.percentage : 0}
          className="h-1.5"
        />
        <div className="mt-2 flex items-center gap-1.5">
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
            ~{module.estimatedHours}h
          </Badge>
          {progress.isComplete && (
            <Badge className="bg-emerald-500/10 text-emerald-600 text-[10px] px-1.5 py-0 border-emerald-500/20">
              Complete
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return <Link href={`/modules/${module.slug}`}>{content}</Link>;
}
