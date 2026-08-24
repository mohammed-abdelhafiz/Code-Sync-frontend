"use client";
import { Code2, Clock, Users, Trophy, Loader, History, Sparkles } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useRecentSessions } from "@/hooks/useSession";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Session } from "@/lib/types";

export function RecentSessions() {
  const { data: sessions, isLoading, isError, refetch } = useRecentSessions();

  return (
    <div className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl p-6 shadow-md flex flex-col gap-6">
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
            <History className="size-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Your Past Sessions</h2>
            <p className="text-xs text-muted-foreground">Review your coding history and partner collaborations</p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="size-9 rounded-full border-2 border-primary border-t-transparent animate-spin mb-3" />
          <p className="text-xs text-muted-foreground">Loading session records...</p>
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <p className="text-sm text-muted-foreground">
            Past sessions could not be loaded.
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : !sessions || sessions.length === 0 ? (
        <div className="text-center py-16 flex flex-col items-center justify-center">
          <div className="size-16 mb-4 bg-primary/10 text-primary border border-primary/20 rounded-2xl flex items-center justify-center">
            <Trophy className="size-8" />
          </div>
          <p className="text-base font-bold text-foreground mb-1">
            No Sessions Yet
          </p>
          <p className="text-xs text-muted-foreground max-w-sm">
            Launch your first live session above to practice with friends or prepare for interviews.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sessions.map((session: Session) => {
            const isEasy = session.difficulty?.toLowerCase() === "easy";
            const isMedium = session.difficulty?.toLowerCase() === "medium";

            return (
              <div
                key={session.id}
                className={`group relative rounded-2xl border p-5 flex flex-col gap-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
                  session.status === "active"
                    ? "bg-primary/5 border-primary/40 hover:border-primary hover:shadow-[0_8px_30px_-10px_rgba(99,102,241,0.25)]"
                    : "bg-background/60 border-border/70 hover:border-primary/40 hover:bg-card/90 hover:shadow-md"
                }`}
              >
                {session.status === "active" && (
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant="outline"
                      className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 gap-1 text-[10px] font-semibold"
                    >
                      <span className="size-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      ACTIVE
                    </Badge>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div
                    className={`size-11 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                      session.status === "active"
                        ? "bg-gradient-to-tr from-primary to-cyan-500 text-white border-primary/30 shadow-sm"
                        : "bg-primary/10 text-primary border-primary/20"
                    }`}
                  >
                    <Code2 className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0 pr-12">
                    <h3 className="font-bold text-sm truncate text-foreground group-hover:text-primary transition-colors">
                      {session.problem}
                    </h3>
                    <Badge
                      className={`capitalize border-0 font-semibold px-2 py-0 text-[10px] text-white mt-1 ${
                        isEasy
                          ? "bg-emerald-500"
                          : isMedium
                            ? "bg-amber-500"
                            : "bg-rose-500"
                      }`}
                    >
                      {session.difficulty}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-muted-foreground pt-1">
                  <div className="flex items-center gap-2">
                    <Clock className="size-3.5 text-primary" />
                    <span>
                      {formatDistanceToNow(new Date(session.createdAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="size-3.5 text-cyan-400" />
                    <span>
                      {session.participant ? "2" : "1"} participant
                      {session.participant ? "s" : ""}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/50 mt-auto text-[11px]">
                  <span className="font-bold text-muted-foreground uppercase tracking-wider">
                    {session.status}
                  </span>
                  <span className="text-muted-foreground/70 font-mono">
                    {new Date(session.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
