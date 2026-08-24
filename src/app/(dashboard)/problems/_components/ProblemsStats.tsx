import { PROBLEMS } from "@/data/problems";

export const ProblemsStats = () => {
  const problems = Object.values(PROBLEMS);
  const easyProblems = problems.filter(
    (problem) => problem.difficulty === "Easy",
  );
  const mediumProblems = problems.filter(
    (problem) => problem.difficulty === "Medium",
  );
  const hardProblems = problems.filter(
    (problem) => problem.difficulty === "Hard",
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl mt-6 shadow-sm">
      <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-background/50 border border-border/40">
        <span className="text-2xl sm:text-3xl font-black text-foreground">{problems.length}</span>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">Total Problems</span>
      </div>
      <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
        <span className="text-2xl sm:text-3xl font-black text-emerald-500">{easyProblems.length}</span>
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mt-0.5">Easy Level</span>
      </div>
      <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
        <span className="text-2xl sm:text-3xl font-black text-amber-500">{mediumProblems.length}</span>
        <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mt-0.5">Medium Level</span>
      </div>
      <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-rose-500/5 border border-rose-500/20">
        <span className="text-2xl sm:text-3xl font-black text-rose-500">{hardProblems.length}</span>
        <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wider mt-0.5">Hard Level</span>
      </div>
    </div>
  );
};

