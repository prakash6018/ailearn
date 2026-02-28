"use client";

import { modules } from "@/data/modules";
import { ModuleCard } from "./module-card";

export function ModuleGrid() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Learning Modules</h2>
        <span className="text-sm text-muted-foreground">
          {modules.length} modules
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modules.map((mod) => (
          <ModuleCard key={mod.slug} module={mod} />
        ))}
      </div>
    </section>
  );
}
