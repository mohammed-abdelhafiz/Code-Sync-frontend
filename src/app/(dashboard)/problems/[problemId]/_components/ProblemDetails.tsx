import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Problem } from "@/data/problems";
import { useMemo } from "react";
interface ProblemDetailsProps {
  problem: Problem;
  currentProblemId: string;
  onProblemChange: (problemId: string) => void;
  allProblems: Problem[];
}
export const ProblemDetails = ({
  problem,
  currentProblemId,
  onProblemChange,
  allProblems,
}: ProblemDetailsProps) => {
  const items = useMemo(() => {
    return allProblems.map((problem) => ({
      value: problem.id,
      label: `${problem.title} - ${problem.difficulty}`,
    }));
  }, [allProblems]);
  return (
    <div className="h-full overflow-y-auto scrollbar-none">
      <div>
        <div className="flex justify-between px-6">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold">{problem.title}</h1>
            <h3 className="text-sm text-muted-foreground">
              {problem.category}
            </h3>
          </div>
          <div>
            <Badge
              className="p-2.5"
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
        </div>
        <div className="p-6">
          <Select
            items={items}
            value={currentProblemId}
            onValueChange={(value) => {
              if (value) {
                onProblemChange(value);
              }
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Choose problem</SelectLabel>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="m-6 border border-primary/50 shadow-sm rounded-lg p-4">
        <h2 className="text-lg font-bold mb-2">Description</h2>
        <p className="text-sm text-muted-foreground">
          {problem.description.text}
        </p>
        {problem.description.notes.map((note, index) => (
          <div
            key={index}
            className="flex gap-1 items-start mt-2 text-sm italic"
          >
            <span className="text-muted-foreground mt-0.5">•</span>
            <p className="text-sm text-muted-foreground">{note}</p>
          </div>
        ))}
      </div>
      <div className="m-6 border border-primary/50 shadow-sm rounded-lg p-4">
        <h2 className="text-lg font-bold mb-2">Examples</h2>
        {problem.examples.map((example, index) => (
          <div
            key={index}
            className="mb-4 border-b pb-2 last:border-0 last:pb-0"
          >
            <h4 className="text-md font-semibold mb-1 italic">
              Example {index + 1}
            </h4>
            <div className="space-y-2">
              <div className="space-y-1">
                <span className="text-primary">Input:</span>
                <p>{example.input}</p>
              </div>
              <div className="space-y-1">
                <span className="text-primary">Output:</span>
                <p>{example.output}</p>
              </div>
              {example.explanation && (
                <div>
                  <span className="text-primary">Explanation:</span>
                  <p className="text-sm text-muted-foreground">
                    {example.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="m-6 border border-primary/50 shadow-sm rounded-lg p-4">
        <h2 className="text-lg font-bold mb-2">Constraints</h2>
        <div className="space-y-1">
          {problem.constraints.map((constraint, index) => (
            <div key={index} className="flex gap-1 items-start text-sm">
              <span className="text-muted-foreground mt-0.5">•</span>
              <p className="text-sm text-muted-foreground">{constraint}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
