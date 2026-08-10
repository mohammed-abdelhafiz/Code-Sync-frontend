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
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="bg-primary/10 rounded-md p-2">
          <Icon className="text-primary size-5" />
        </div>
        {showLiveBadge && (
          <Badge className="flex items-center gap-1.5" variant="secondary">
            live
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-bold">{value ?? 0}</span>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
};


