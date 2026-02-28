"use client";

import dynamic from "next/dynamic";
import { DemoShell } from "@/components/demos/demo-shell";
import type { DemoMeta } from "@/types/demo";

const LinearRegressionDemo = dynamic(
  () => import("@/components/demos/linear-regression/linear-regression-demo"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-pulse text-muted-foreground">
          Loading TensorFlow.js demo...
        </div>
      </div>
    ),
  }
);

const demoComponents: Record<string, React.ComponentType> = {
  "linear-regression": LinearRegressionDemo,
};

interface DemoPageContentProps {
  demo: DemoMeta;
}

export function DemoPageContent({ demo }: DemoPageContentProps) {
  const DemoComponent = demoComponents[demo.slug];

  return (
    <DemoShell meta={demo}>
      {DemoComponent ? (
        <DemoComponent />
      ) : (
        <div className="flex h-48 items-center justify-center rounded-lg border text-muted-foreground">
          This demo is coming soon.
        </div>
      )}
    </DemoShell>
  );
}
