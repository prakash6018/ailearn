import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import type { DemoMeta } from "@/types/demo";

interface DemoShellProps {
  meta: DemoMeta;
  children: React.ReactNode;
}

export function DemoShell({ meta, children }: DemoShellProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Demos", href: "/demos" },
          { label: meta.title },
        ]}
      />

      <div className="mt-6 mb-6">
        <Link href="/demos">
          <Button variant="ghost" size="sm" className="mb-3 -ml-2">
            <ArrowLeft className="mr-1 h-4 w-4" />
            All Demos
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">{meta.title}</h1>
        <p className="mt-2 text-muted-foreground">{meta.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {meta.techStack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
          <Badge variant="outline" className="text-xs capitalize">
            {meta.difficulty}
          </Badge>
        </div>
      </div>

      {children}
    </div>
  );
}
