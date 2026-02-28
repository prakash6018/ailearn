import { Code2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/code-block";

interface CodeExampleProps {
  title: string;
  content: string;
  metadata: {
    language: string;
    code: string;
    filename?: string;
  };
}

export function CodeExample({ title, content, metadata }: CodeExampleProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Code2 className="h-5 w-5 text-green-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{content}</p>
        <CodeBlock
          code={metadata.code}
          language={metadata.language}
          filename={metadata.filename}
        />
      </CardContent>
    </Card>
  );
}
