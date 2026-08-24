import { Badge } from "@/components/ui/badge";
import { ChevronRight, Code2, Sparkles, Tag } from "lucide-react";
import Link from "next/link";
import type { Problem } from "@/data/problems";

export const ProblemCard = ({ problem }: { problem: Problem }) => {
  const isEasy = problem.difficulty === "Easy";
  const isMedium = problem.difficulty === "Medium";

  return (
    <div className="group relative rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/90 hover:shadow-[0_10px_30px_-10px_rgba(99,102,241,0.2)]">
      {/* Subtle hover gradient accent */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
            <Code2 className="size-5" />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {problem.title}
              </h2>
              <Badge
                className={`border-0 font-semibold px-2.5 py-0.5 text-xs text-white ${
                  isEasy
                    ? "bg-emerald-600 dark:bg-emerald-500 shadow-sm shadow-emerald-500/20"
                    : isMedium
                      ? "bg-amber-500 shadow-sm shadow-amber-500/20"
                      : "bg-rose-500 shadow-sm shadow-rose-500/20"
                }`}
              >
                {problem.difficulty}
              </Badge>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground/80 rounded-md bg-secondary/80 px-2 py-0.5 border border-border/50">
                <Tag className="size-3" />
                {problem.category}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed max-w-2xl">
              {problem.description.text}
            </p>
          </div>
        </div>

        <div className="shrink-0 self-end sm:self-center">
          <Link
            href={`/problems/${problem.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:scale-105 active:scale-95"
          >
            <span>Solve Challenge</span>
            <ChevronRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

