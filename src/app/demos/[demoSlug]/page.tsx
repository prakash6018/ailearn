import { demos, getDemo } from "@/data/demos";
import { DemoPageContent } from "@/components/demos/demo-page-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return demos
    .filter((d) => d.isAvailable)
    .map((d) => ({ demoSlug: d.slug }));
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ demoSlug: string }>;
}) {
  const { demoSlug } = await params;
  const demo = getDemo(demoSlug);

  if (!demo) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <p>Demo not found.</p>
      </div>
    );
  }

  return <DemoPageContent demo={demo} />;
}
