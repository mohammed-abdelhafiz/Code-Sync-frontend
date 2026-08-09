import { Card } from "@/components/ui/card";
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
    <Card className="grid grid-cols-4 p-4 bg-card border border-primary-foreground/20 mt-10">
      <div className="flex flex-col items-center justify-center gap-1 border-r border-primary/30">
        <h2 className="text-2xl font-bold">{problems.length}</h2>
        <p>Total</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 border-r border-primary/30">
        <h2 className="text-2xl font-bold text-primary">
          {easyProblems.length}
        </h2>
        <p>Easy</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 border-r border-primary/30">
        <h2 className="text-2xl font-bold">{mediumProblems.length}</h2>
        <p>Medium</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1">
        <h2 className="text-2xl font-bold text-destructive">
          {hardProblems.length}
        </h2>
        <p>Hard</p>
      </div>
    </Card>
  );
};
