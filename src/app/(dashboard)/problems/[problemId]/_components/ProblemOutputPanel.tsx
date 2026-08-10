interface ProblemOutputPanelProps {
  output: { success: boolean; output?: string; error?: string } | null;
}
export const ProblemOutputPanel = ({ output }: ProblemOutputPanelProps) => {
  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b border-primary/50 text-sm font-medium text-muted-foreground">
        Output
      </div>
      <div className="flex-1 overflow-auto">
        {output ? (
          output.success ? (
            <div className="p-4 text-sm whitespace-pre-wrap">
              {output.output}
            </div>
          ) : (
            <div className="p-4 text-destructive text-sm">{output.error}</div>
          )
        ) : (
          <div className="p-4 text-muted-foreground text-sm">
            Press run to see the output
          </div>
        )}
      </div>
    </div>
  );
};
