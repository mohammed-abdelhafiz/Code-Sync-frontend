import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  colorClass?: string;
}

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
  badge,
  colorClass = "text-primary bg-primary/10 border-primary/20",
}: FeatureCardProps) => {
  return (
    <div className="group relative rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-card/90 hover:shadow-[0_12px_36px_-10px_rgba(99,102,241,0.2)]">
      {/* Decorative hover gradient corner */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-col items-start text-left">
        <div className="flex w-full items-center justify-between mb-4">
          <div className={`flex size-12 items-center justify-center rounded-xl border p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${colorClass}`}>
            <Icon className="size-6" />
          </div>
          {badge && (
            <span className="rounded-full bg-secondary/80 px-2.5 py-0.5 text-[11px] font-medium text-foreground/80 border border-border/60">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-foreground transition-colors duration-200 group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
};

