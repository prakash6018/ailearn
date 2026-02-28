import { Brain } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-6 sm:flex-row sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Brain className="h-4 w-4" />
          <span>AI Journey — Learn AI from beginner to production</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Fully static. No backend. Runs entirely in your browser.
        </p>
      </div>
    </footer>
  );
}
