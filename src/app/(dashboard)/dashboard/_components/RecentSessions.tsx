"use client";
import { Code2, Clock, Users, Trophy, Loader } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useRecentSessions } from "@/hooks/useSession";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Session } from "@/lib/types";

export function RecentSessions() {
  const { data: sessions, isLoading, isError, refetch } = useRecentSessions();

  return (
    <div className="mt-8 bg-card border border-primary-foreground/20 rounded-xl p-6 flex flex-col gap-6">
      <div className="flex flex-row items-center gap-3">
        <div className="p-2 bg-primary/10 text-primary rounded-xl">
          <Clock className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Your Past Sessions</h2>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
          <p className="text-sm text-muted-foreground">
            Past sessions could not be loaded.
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : !sessions || sessions.length === 0 ? (
        <div className="text-center py-16 flex flex-col items-center justify-center">
          <div className="w-20 h-20 mb-4 bg-primary/10 rounded-3xl flex items-center justify-center">
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          <p className="text-base font-semibold text-foreground mb-1">
            No sessions yet
          </p>
          <p className="text-sm text-muted-foreground">
            Start your coding journey today!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sessions.map((session: Session) => (
            <div
              key={session.id}
              className={`relative transition-all duration-200 border bg-card rounded-xl p-5 flex flex-col gap-4 ${
                session.status === "active"
                  ? "bg-primary/5 border-primary/30 hover:border-primary/50"
                  : "border-primary-foreground/20 hover:border-primary/30"
              }`}
            >
              {session.status === "active" && (
                <div className="absolute top-3 right-3">
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/20 gap-1"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                    ACTIVE
                  </Badge>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    session.status === "active"
                      ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground"
                      : "bg-gradient-to-br from-primary to-secondary text-primary-foreground"
                  }`}
                >
                  <Code2 className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base mb-1 truncate text-foreground">
                    {session.problem}
                  </h3>
                  <Badge
                    className={`capitalize border-0 font-medium px-2 py-0.5 text-xs text-white ${
                      session.difficulty?.toLowerCase() === "easy"
                        ? "bg-emerald-600 dark:bg-emerald-500"
                        : session.difficulty?.toLowerCase() === "medium"
                          ? "bg-amber-500"
                          : "bg-destructive text-destructive-foreground"
                    }`}
                  >
                    {session.difficulty}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>
                    {formatDistanceToNow(new Date(session.createdAt), {
                      addSuffix: true,
                        })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>
                    {session.participant ? "2" : "1"} participant
                    {session.participant ? "s" : ""}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-primary-foreground/20 mt-auto">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  {session.status}
                </span>
                <span className="text-xs text-muted-foreground/60">
                  {new Date(session.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
