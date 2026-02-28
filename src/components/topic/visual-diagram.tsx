"use client";

import dynamic from "next/dynamic";
import { GitBranch } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MermaidRenderer = dynamic(
  () =>
    import("@/components/shared/mermaid-renderer").then(
      (mod) => mod.MermaidRenderer
    ),
  { ssr: false, loading: () => <div className="h-48 animate-pulse rounded bg-muted" /> }
);

interface VisualDiagramProps {
  title: string;
  metadata: {
    mermaidCode: string;
    caption: string;
  };
}

export function VisualDiagram({ title, metadata }: VisualDiagramProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <GitBranch className="h-5 w-5 text-purple-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <MermaidRenderer chart={metadata.mermaidCode} />
        <p className="text-center text-xs text-muted-foreground italic">
          {metadata.caption}
        </p>
      </CardContent>
    </Card>
  );
}
