import { Sparkles, Terminal } from "lucide-react";
import { ProblemsList } from "./_components/ProblemsList";
import { ProblemsStats } from "./_components/ProblemsStats";

export default function ProblemsPage() {
  return (
    <div className="flex flex-col gap-6 pb-12 w-full">
      {/* Header Banner */}
      <div className="shrink-0 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card to-card p-6 shadow-md backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/25 shadow-sm">
            <Terminal className="size-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                Practice <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">Problems</span>
              </h1>
              <Sparkles className="size-5 text-amber-400 animate-pulse" />
            </div>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Sharpen your algorithmic thinking and data structures proficiency.
            </p>
          </div>
        </div>
      </div>

      <ProblemsList />
      <ProblemsStats />
    </div>
  );
}
