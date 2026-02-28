import { modules } from "@/data/modules";
import { ModuleCard } from "@/components/dashboard/module-card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export default function ModulesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Modules" }]} />
      <div className="mt-6">
        <h1 className="text-3xl font-bold">All Learning Modules</h1>
        <p className="mt-2 text-muted-foreground">
          {modules.length} modules covering AI from the basics to production systems.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modules.map((mod) => (
          <ModuleCard key={mod.slug} module={mod} />
        ))}
      </div>
    </div>
  );
}
