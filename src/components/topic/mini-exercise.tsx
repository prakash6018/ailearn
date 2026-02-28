"use client";

import { useState } from "react";
import { PenTool, Eye, EyeOff, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/shared/code-block";

interface MiniExerciseProps {
  title: string;
  metadata: {
    prompt: string;
    hints: string[];
    sampleSolution: string;
    solutionLanguage: string;
  };
}

export function MiniExercise({ title, metadata }: MiniExerciseProps) {
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <Card className="border-emerald-500/20 bg-emerald-500/5">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <PenTool className="h-5 w-5 text-emerald-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{metadata.prompt}</p>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowHints(!showHints)}
          >
            <Lightbulb className="mr-1.5 h-3.5 w-3.5" />
            {showHints ? "Hide Hints" : "Show Hints"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowSolution(!showSolution)}
          >
            {showSolution ? (
              <EyeOff className="mr-1.5 h-3.5 w-3.5" />
            ) : (
              <Eye className="mr-1.5 h-3.5 w-3.5" />
            )}
            {showSolution ? "Hide Solution" : "Show Solution"}
          </Button>
        </div>

        {showHints && (
          <div className="rounded-lg border bg-background p-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Hints:
            </p>
            <ul className="space-y-1">
              {metadata.hints.map((hint, i) => (
                <li key={i} className="text-sm text-muted-foreground">
                  {i + 1}. {hint}
                </li>
              ))}
            </ul>
          </div>
        )}

        {showSolution && (
          <div>
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Sample Solution:
            </p>
            <CodeBlock
              code={metadata.sampleSolution}
              language={metadata.solutionLanguage}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
