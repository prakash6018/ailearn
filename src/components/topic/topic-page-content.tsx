"use client";

import { ExplanationSection } from "@/components/topic/explanation-section";
import { DailyExample } from "@/components/topic/daily-example";
import { VisualDiagram } from "@/components/topic/visual-diagram";
import { CodeExample } from "@/components/topic/code-example";
import { MiniExercise } from "@/components/topic/mini-exercise";
import { QuizSection } from "@/components/topic/quiz-section";
import { IndustryUseCase } from "@/components/topic/industry-use-case";
import { CompletionMarker } from "@/components/topic/completion-marker";
import { TopicNav } from "@/components/topic/topic-nav";
import { Separator } from "@/components/ui/separator";
import type { Module, Topic, ModuleSlug, TopicSection } from "@/types/module";

interface TopicPageContentProps {
  module: Module;
  topic: Topic;
}

export function TopicPageContent({ module: mod, topic }: TopicPageContentProps) {
  return (
    <div className="space-y-6">
      {topic.sections.map((section, i) => (
        <SectionRenderer key={i} section={section} />
      ))}

      <Separator />

      {topic.quiz.questions.length > 0 && (
        <QuizSection
          quiz={topic.quiz}
          moduleSlug={mod.slug as ModuleSlug}
          topicSlug={topic.slug}
        />
      )}

      <CompletionMarker
        moduleSlug={mod.slug as ModuleSlug}
        topicSlug={topic.slug}
      />

      <TopicNav
        moduleSlug={mod.slug}
        topics={mod.topics}
        currentTopicSlug={topic.slug}
      />
    </div>
  );
}

function SectionRenderer({ section }: { section: TopicSection }) {
  switch (section.type) {
    case "explanation":
      return (
        <ExplanationSection title={section.title} content={section.content} />
      );
    case "daily-example":
      return <DailyExample title={section.title} content={section.content} />;
    case "diagram":
      return (
        <VisualDiagram
          title={section.title}
          metadata={section.metadata as { mermaidCode: string; caption: string }}
        />
      );
    case "code-example":
      return (
        <CodeExample
          title={section.title}
          content={section.content}
          metadata={
            section.metadata as {
              language: string;
              code: string;
              filename?: string;
            }
          }
        />
      );
    case "exercise":
      return (
        <MiniExercise
          title={section.title}
          metadata={
            section.metadata as {
              prompt: string;
              hints: string[];
              sampleSolution: string;
              solutionLanguage: string;
            }
          }
        />
      );
    case "industry-use-case":
      return (
        <IndustryUseCase title={section.title} content={section.content} />
      );
    default:
      return null;
  }
}
