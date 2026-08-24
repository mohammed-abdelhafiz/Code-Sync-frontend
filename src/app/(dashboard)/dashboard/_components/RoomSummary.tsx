import { Badge } from "@/components/ui/badge";
import { CodeXml, Shield, Users } from "lucide-react";

interface RoomSummaryProps {
  problem: string;
  difficulty: string;
}

export const RoomSummary = ({ problem, difficulty }: RoomSummaryProps) => {
  const isEasy = difficulty.toLowerCase() === "easy";
  const isMedium = difficulty.toLowerCase() === "medium";

  return (
    <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary border border-primary/25">
          <CodeXml className="size-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Selected Challenge</h4>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="font-bold text-foreground text-sm truncate">{problem}</span>
            <Badge
              className={`capitalize border-0 font-semibold px-2 py-0 text-[10px] text-white ${
                isEasy
                  ? "bg-emerald-500"
                  : isMedium
                    ? "bg-amber-500"
                    : "bg-rose-500"
              }`}
            >
              {difficulty}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/50 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Users className="size-3.5 text-cyan-400" />
          <span>Max 2 Peers (1-on-1)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Shield className="size-3.5 text-emerald-400" />
          <span>HD WebRTC Encrypted</span>
        </div>
      </div>
    </div>
  );
};

