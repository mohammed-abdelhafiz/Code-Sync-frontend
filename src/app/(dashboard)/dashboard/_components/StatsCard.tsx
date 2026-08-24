import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number | string | undefined;
  icon: LucideIcon;
  showLiveBadge: boolean;
}

export const StatsCard = ({
  title,
  value,
  icon: Icon,
  showLiveBadge,
}: StatsCardProps) => {
  return (
    <div className="group relative rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur-xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/90 hover:shadow-[0_10px_30px_-10px_rgba(99,102,241,0.2)]">
      {/* Decorative subtle ambient corner */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between">
        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-5" />
        </div>

        {showLiveBadge && (
          <Badge className="flex items-center gap-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-semibold text-[11px] px-2.5 py-0.5" variant="secondary">
            LIVE NOW
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
          </Badge>
        )}
      </div>

      <div className="relative mt-4 flex flex-col gap-0.5">
        <span className="text-3xl font-black tracking-tight text-foreground">
          {value ?? 0}
        </span>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </p>
      </div>
    </div>
  );
};



