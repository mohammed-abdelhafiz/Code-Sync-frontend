import { PROBLEMS } from "@/data/problems";
import { ProblemCard } from "./ProblemCard";

export const ProblemsList = () => {
  const problems = Object.values(PROBLEMS);

  return (
    <div className="space-y-6 mt-6">
      {problems.map((problem) => (
        <ProblemCard key={problem.id} problem={problem} />
      ))}
    </div>
  );
}; 
