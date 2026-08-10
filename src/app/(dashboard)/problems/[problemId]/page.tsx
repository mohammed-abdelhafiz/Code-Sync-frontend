import { ProblemPageClient } from "./_components/ProblemPageClient";

export default async function ProblemPage({
  params,
}: {
  params: Promise<{ problemId: string }>;
}) {
  const { problemId } = await params;
  return <ProblemPageClient problemId={problemId} />;
}
