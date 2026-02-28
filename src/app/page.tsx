"use client";

import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { ModuleGrid } from "@/components/dashboard/module-grid";
import { LearningPath } from "@/components/dashboard/learning-path";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <DashboardHero />
      <StatsCards />
      <LearningPath />
      <ModuleGrid />
    </div>
  );
}
