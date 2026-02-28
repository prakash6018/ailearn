import Link from "next/link";
import { Circle, Clock, BookOpen } from "lucide-react";
import { modules, getModule } from "@/data/modules";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ModuleProgressBar } from "@/components/topic/module-progress-bar";

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.map((m) => ({ moduleSlug: m.slug }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ moduleSlug: string }>;
}) {
  const { moduleSlug } = await params;
  const mod = getModule(moduleSlug);
  if (!mod) return <div>Module not found</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Modules", href: "/modules" },
          { label: mod.shortTitle },
        ]}
      />

      <div className="mt-6">
        <h1 className="text-3xl font-bold">{mod.title}</h1>
        <p className="mt-2 text-muted-foreground">{mod.description}</p>
        <div className="mt-3 flex items-center gap-3">
          <Badge variant="secondary">
            <Clock className="mr-1 h-3 w-3" />
            ~{mod.estimatedHours} hours
          </Badge>
          <Badge variant="secondary">
            {mod.topics.length} topics
          </Badge>
        </div>
      </div>

      {mod.topics.length > 0 && <ModuleProgressBar moduleSlug={mod.slug} />}

      <div className="mt-8 space-y-3">
        {mod.topics.length > 0 ? (
          mod.topics.map((topic, i) => (
            <Link
              key={topic.slug}
              href={`/modules/${mod.slug}/${topic.slug}`}
              className="block"
            >
              <Card className="transition-all hover:shadow-md hover:-translate-y-0.5">
                <CardContent className="flex items-center gap-4 p-4">
                  <TopicStatusIcon moduleSlug={mod.slug} topicSlug={topic.slug} />
                  <div className="flex-1">
                    <p className="font-medium">
                      {i + 1}. {topic.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {topic.sections.length} sections
                      {topic.quiz.questions.length > 0 &&
                        ` · ${topic.quiz.questions.length}-question quiz`}
                    </p>
                  </div>
                  {topic.relatedDemoSlug && (
                    <Badge variant="outline" className="text-xs">
                      Has Demo
                    </Badge>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <BookOpen className="h-10 w-10 text-muted-foreground/40" />
              <h3 className="text-lg font-semibold">Content Coming Soon</h3>
              <p className="max-w-sm text-sm text-muted-foreground">
                This module is being developed. Topics, exercises, quizzes, and
                interactive demos will be added here soon.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function TopicStatusIcon({
  moduleSlug,
  topicSlug,
}: {
  moduleSlug: string;
  topicSlug: string;
}) {
  // This will be hydrated client-side via ModuleProgressBar
  // For static render, show circle
  return <Circle className="h-5 w-5 text-muted-foreground/40" />;
}
