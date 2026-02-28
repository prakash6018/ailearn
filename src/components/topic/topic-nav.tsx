import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Topic } from "@/types/module";

interface TopicNavProps {
  moduleSlug: string;
  topics: Topic[];
  currentTopicSlug: string;
}

export function TopicNav({ moduleSlug, topics, currentTopicSlug }: TopicNavProps) {
  const currentIndex = topics.findIndex((t) => t.slug === currentTopicSlug);
  const prev = currentIndex > 0 ? topics[currentIndex - 1] : null;
  const next = currentIndex < topics.length - 1 ? topics[currentIndex + 1] : null;

  return (
    <div className="flex items-center justify-between pt-4">
      {prev ? (
        <Link href={`/modules/${moduleSlug}/${prev.slug}`}>
          <Button variant="outline" size="sm">
            <ChevronLeft className="mr-1 h-4 w-4" />
            {prev.title}
          </Button>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link href={`/modules/${moduleSlug}/${next.slug}`}>
          <Button variant="outline" size="sm">
            {next.title}
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      ) : (
        <Link href={`/modules/${moduleSlug}`}>
          <Button variant="outline" size="sm">
            Back to Module
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      )}
    </div>
  );
}
