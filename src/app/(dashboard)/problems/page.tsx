import { ProblemsList } from "./_components/ProblemsList";
import { ProblemsStats } from "./_components/ProblemsStats";

export default function ProblemsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">Practice Problems</h1>
      <p className="text-muted-foreground">
        Sharpen your problem-solving skills with our curated collection of
        coding challenges.
      </p>
      <ProblemsList />
      <ProblemsStats />
    </div>
  );
}
