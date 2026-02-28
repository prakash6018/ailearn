import { modules, getModule, getTopic } from "@/data/modules";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { TopicPageContent } from "@/components/topic/topic-page-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.flatMap((m) =>
    m.topics.map((t) => ({
      moduleSlug: m.slug,
      topicSlug: t.slug,
    }))
  );
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; topicSlug: string }>;
}) {
  const { moduleSlug, topicSlug } = await params;
  const mod = getModule(moduleSlug);
  const topic = getTopic(moduleSlug, topicSlug);

  if (!mod || !topic) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <p>Topic not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Modules", href: "/modules" },
          { label: mod.shortTitle, href: `/modules/${mod.slug}` },
          { label: topic.title },
        ]}
      />

      <div className="mt-6 mb-8">
        <h1 className="text-3xl font-bold">{topic.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Module: {mod.shortTitle} · Topic {topic.order} of{" "}
          {mod.topics.length}
        </p>
      </div>

      <TopicPageContent module={mod} topic={topic} />
    </div>
  );
}
