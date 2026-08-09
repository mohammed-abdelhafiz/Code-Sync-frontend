import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ChevronRight, CodeXml } from "lucide-react";
import Link from "next/link";
import type { Problem } from "@/data/problems";

export const ProblemCard = ({ problem }: { problem: Problem }) => {
  return (
    <Card className="p-4 bg-card border border-primary-foreground/20 hover:border-primary transition cursor-pointer">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-row gap-2">
            <div className="bg-primary/10 p-1 rounded-lg self-start">
              <CodeXml className="text-primary text-lg" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">{problem.title}</h2>
                <Badge
                  variant={
                    problem.difficulty === "Easy"
                      ? "default"
                      : problem.difficulty === "Medium"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {problem.difficulty}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {problem.category}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {problem.description.text}
          </p>
        </div>
        <Link
          href={`/problems/${problem.id}`}
          className="bg-primary text-primary-foreground flex items-center px-4 py-1 rounded-lg hover:bg-primary/90 transition group"
        >
          Solve
          <ChevronRight className="size-4 ml-1 group-hover:translate-x-0.5 transition" />
        </Link>
      </div>
    </Card>
  );
};
