import { CodeXml } from "lucide-react";

interface RoomSummaryProps {
  problem: string;
  difficulty: string;
}

export const RoomSummary = ({ problem, difficulty }: RoomSummaryProps) => {
  return (
    <div className="bg-secondary flex items-center gap-3 p-2 rounded-lg">
      <div>
        <CodeXml />
      </div>
      <div className="flex flex-col">
        <h3 className="text-lg font-semibold">Room summary</h3>
        <p className="text-sm text-muted-foreground">
          problem:{" "}
          <span className="font-semibold">{`${problem} - ${difficulty}`}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          Max participants:
          <span className="font-semibold">2 (1-on-1 session)</span>
        </p>
      </div>
    </div>
  );
};
