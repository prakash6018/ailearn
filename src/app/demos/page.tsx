import Link from "next/link";
import { Play, Clock, Lock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { demos } from "@/data/demos";

export default function DemosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Demos" }]} />

      <div className="mt-6">
        <h1 className="text-3xl font-bold">Interactive Demos</h1>
        <p className="mt-2 text-muted-foreground">
          Hands-on machine learning experiments running entirely in your browser.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((demo) => (
          <Card
            key={demo.slug}
            className={`transition-all ${
              demo.isAvailable
                ? "hover:shadow-md hover:-translate-y-0.5"
                : "opacity-60"
            }`}
          >
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-base">
                <span className="line-clamp-1">{demo.title}</span>
                {!demo.isAvailable && (
                  <Lock className="h-4 w-4 text-muted-foreground shrink-0" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {demo.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {demo.techStack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-[10px] px-1.5">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  ~{demo.estimatedMinutes} min
                  <Badge variant="outline" className="text-[10px] capitalize">
                    {demo.difficulty}
                  </Badge>
                </div>
                {demo.isAvailable ? (
                  <Link href={`/demos/${demo.slug}`}>
                    <Button size="sm" variant="default">
                      <Play className="mr-1 h-3.5 w-3.5" />
                      Launch
                    </Button>
                  </Link>
                ) : (
                  <Badge variant="secondary" className="text-[10px]">
                    Coming Soon
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
