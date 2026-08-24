/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { PROBLEMS } from "@/data/problems";
import { useEffect, useState } from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { ProblemDetails } from "./ProblemDetails";
import { CodeEditorPanel } from "./CodeEditorPanel";
import { ProblemOutputPanel } from "./ProblemOutputPanel";
import { useRouter } from "next/navigation";
import { executeCode } from "@/lib/piston";
import { toast } from "sonner";
import confetti from "canvas-confetti";

interface ProblemPageClientProps {
  problemId: string;
}
export const ProblemPageClient = ({ problemId }: ProblemPageClientProps) => {
  const [selectedLang, setSelectedLang] = useState<string>("javascript");
  const [code, setCode] = useState<string>(
    PROBLEMS[problemId].starterCode.javascript,
  );
  const [output, setOutput] = useState<{ success: boolean; output?: string; error?: string } | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const currentProblem = PROBLEMS[problemId];

  useEffect(() => {
    setCode(
      PROBLEMS[problemId].starterCode[
        selectedLang as "javascript" | "python" | "java"
      ],
    );
    setOutput(null);
  }, [problemId, selectedLang]);

  const router = useRouter();

  const handleLanguageChange = (language: string) => {
    setSelectedLang(language);
  };
  const handleProblemChange = (problemId: string) => {
    router.push(`/problems/${problemId}`);
  };
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 250,
      origin: { x: 0.2, y: 0.6 },
    });

    confetti({
      particleCount: 80,
      spread: 250,
      origin: { x: 0.8, y: 0.6 },
    });
  };
  const normalizeOutput = (output: string) => {
    // normalize output for comparison (trim whitespace, handle different spacing)
    return output
      .trim()
      .split("\n")
      .map((line) =>
        line
          .trim()
          // remove spaces after [ and before ]
          .replace(/\[\s+/g, "[")
          .replace(/\s+\]/g, "]")
          // normalize spaces around commas to single space after comma
          .replace(/\s*,\s*/g, ","),
      )
      .filter((line) => line.length > 0)
      .join("\n");
  };
  const checkIfTestCasesPassed = (
    actualOutput: string,
    expectedOutput: string,
  ) => {
    const normalizedActual = normalizeOutput(actualOutput);
    const normalizedExpected = normalizeOutput(expectedOutput);

    return normalizedActual === normalizedExpected;
  };
  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput(null);
    const result = await executeCode(
      selectedLang as "javascript" | "python" | "java",
      code,
    );
    setOutput(result);
    setIsRunning(false);

    if (result.success) {
      const expectedOutput =
        currentProblem.expectedOutput[
          selectedLang as "javascript" | "python" | "java"
        ];
      const testsPassed = checkIfTestCasesPassed(result.output || "", expectedOutput);
      if (testsPassed) {
        toast.success("All test cases passed, 🎉");
        triggerConfetti();
      } else {
        toast.error("Test cases failed, check your code and try again.");
      }
    } else {
      toast.error("An error occured while executing your code");
    }
  };
  return (
    <div className="h-full">
      <Group>
        <Panel defaultSize="40%" minSize="30%">
          <ProblemDetails
            problem={currentProblem}
            currentProblemId={problemId}
            onProblemChange={handleProblemChange}
            allProblems={Object.values(PROBLEMS)}
          />
        </Panel>
        <Separator className="w-1 bg-primary/50 hover:bg-primary cursor-col-resize transition-colors" />
        <Panel defaultSize="60%" minSize="40%">
          <Group orientation="vertical">
            <Panel defaultSize="70%" minSize="30%">
              <CodeEditorPanel
                code={code}
                onCodeChange={setCode}
                selectedLang={selectedLang}
                onLanguageChange={handleLanguageChange}
                onRunCode={handleRunCode}
                isRunning={isRunning}
              />
            </Panel>
            <Separator className="h-1 bg-primary/50 hover:bg-primary cursor-row-resize transition-colors" />
            <Panel defaultSize="30%" minSize="20%">
              <ProblemOutputPanel output={output} />
            </Panel>
          </Group>
        </Panel>
      </Group>
    </div>
  );
};
