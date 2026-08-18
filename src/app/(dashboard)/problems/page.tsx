import { ProblemsList } from "./_components/ProblemsList";
import { ProblemsStats } from "./_components/ProblemsStats";

export default function ProblemsPage() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0">
        <h1 className="mb-2 text-4xl font-bold">Practice Problems</h1>
        <p className="text-muted-foreground">
          Sharpen your problem-solving skills with our curated collection of
          coding challenges.
        </p>
      </div>
      <ProblemsList />
      <ProblemsStats />
    </div>
  );
}
