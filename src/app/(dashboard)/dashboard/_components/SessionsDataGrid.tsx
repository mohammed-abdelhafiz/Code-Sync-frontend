"use client";
import { useActiveSessions, useRecentSessions } from "@/hooks/useSession";
import { StatsCard } from "./StatsCard";
import {
  ArrowRightIcon,
  CodeXml,
  Crown,
  Radio,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { Session } from "@/lib/types";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const SessionsDataGrid = () => {
  const {
    data: activeSessions,
    isLoading: isLoadingActiveSessions,
    isError: hasActiveSessionsError,
    refetch: refetchActiveSessions,
  } = useActiveSessions();
  const { data: recentSessions } = useRecentSessions();
  const { user } = useUser();
  const totalSessions =
    (activeSessions?.length || 0) + (recentSessions?.length || 0);

  const isUserInTheSession = (session: Session) => {
    return (
      session.host.clerkId === user?.id ||
      session.participant?.clerkId === user?.id
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* Left Column Stats */}
      <div className="flex flex-col gap-4">
        <StatsCard
          icon={Users}
          title="Active Live Sessions"
          value={activeSessions?.length}
          showLiveBadge={true}
        />
        <StatsCard
          icon={Trophy}
          title="Total Sessions Completed"
          value={totalSessions}
          showLiveBadge={false}
        />
      </div>

      {/* Right Column Active Rooms */}
      <div className="md:col-span-2 flex flex-col min-h-[420px] rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl shadow-md overflow-hidden">
        <div className="flex flex-row items-center justify-between p-5 border-b border-border/60 bg-muted/20 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Radio className="size-4 animate-pulse" />
            </div>
            <h2 className="text-lg font-bold text-foreground">
              Live Collaboration Rooms
            </h2>
          </div>

          <Badge
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 border-primary/30 bg-primary/10 text-primary"
            variant="secondary"
          >
            {activeSessions?.length || 0} Open Now
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
          </Badge>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden flex flex-col p-4">
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3 scrollbar-none pr-1">
            {isLoadingActiveSessions ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin mb-3" />
                <p className="text-sm text-muted-foreground">Discovering active rooms...</p>
              </div>
            ) : hasActiveSessionsError ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
                <p className="text-sm text-muted-foreground">
                  Could not load active rooms.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => refetchActiveSessions()}
                >
                  Retry
                </Button>
              </div>
            ) : !activeSessions || activeSessions.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-muted/50 border border-border/80 text-muted-foreground mb-3">
                  <CodeXml className="size-7 opacity-60" />
                </div>
                <p className="font-semibold text-foreground text-sm">No Active Rooms Right Now</p>
                <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                  Create a session above to invite peers and code together in real-time.
                </p>
              </div>
            ) : (
              activeSessions.map((session: Session) => (
                <div
                  key={session.id}
                  className="group relative flex flex-row items-center justify-between p-4 rounded-xl border border-border/60 bg-background/60 hover:bg-card/90 hover:border-primary/40 hover:shadow-md transition-all duration-300 shrink-0"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 transition-transform group-hover:scale-105">
                      <CodeXml className="size-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-sm text-foreground truncate">{session.problem}</p>
                        <Badge
                          className={`capitalize border-0 font-medium px-2 py-0.5 text-[10px] text-white ${
                            session.difficulty?.toLowerCase() === "easy"
                              ? "bg-emerald-600 dark:bg-emerald-500"
                              : session.difficulty?.toLowerCase() === "medium"
                                ? "bg-amber-500"
                                : "bg-rose-500"
                          }`}
                        >
                          {session.difficulty}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Crown className="size-3.5 text-amber-400" />
                          <span className="truncate max-w-[120px]">{session.host.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="size-3.5 text-cyan-400" />
                          <span>{session.participant ? "2/2" : "1/2"}</span>
                        </div>
                        {session.participant && !isUserInTheSession(session) ? (
                          <span className="rounded bg-destructive/10 text-destructive text-[10px] px-1.5 py-0.5 font-semibold">FULL</span>
                        ) : (
                          <span className="rounded bg-emerald-500/10 text-emerald-400 text-[10px] px-1.5 py-0.5 font-semibold">OPEN</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 ml-3">
                    {session.participant && !isUserInTheSession(session) ? (
                      <Button disabled variant="outline" size="sm">
                        Full
                      </Button>
                    ) : (
                      <Link href={`/session/${session.id}`}>
                        <Button size="sm" className="gap-1.5 shadow-sm hover:shadow-primary/30 transition-all hover:scale-105">
                          <span>{isUserInTheSession(session) ? "Rejoin" : "Join"}</span>
                          <ArrowRightIcon className="size-3.5" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
