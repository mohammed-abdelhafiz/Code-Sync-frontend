import { PROBLEMS } from "@/data/problems";
import { ProblemCard } from "./ProblemCard";

export const ProblemsList = () => {
  const problems = Object.values(PROBLEMS);

  return (
    <div className="mt-6 min-h-0 flex-1 space-y-6 overflow-y-auto pr-1 scrollbar-none">
      {problems.map((problem) => (
        <ProblemCard key={problem.id} problem={problem} />
      ))}
    </div>
  );
}; 
