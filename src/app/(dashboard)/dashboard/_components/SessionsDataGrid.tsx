"use client";
import { useActiveSessions, useRecentSessions } from "@/hooks/useSession";
import { StatsCard } from "./StatsCard";
import {
  ArrowRightIcon,
  CodeXml,
  Crown,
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
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mt-10">
      <div className="flex flex-col gap-4">
        <StatsCard
          icon={Users}
          title="Active sessions"
          value={activeSessions?.length}
          showLiveBadge={true}
        />
        <StatsCard
          icon={Trophy}
          title="Total sessions"
          value={totalSessions}
          showLiveBadge={false}
        />
      </div>
      <Card className="md:col-span-2 flex flex-col min-h-[250px] md:h-0 md:min-h-full">
        <CardHeader className="flex flex-row items-center justify-between shrink-0">
          <CardTitle className="flex items-center gap-2">
            <Zap className="text-primary size-5" />
            Live Sessions
          </CardTitle>
          <Badge
            className="flex items-center gap-1.5 text-xs"
            variant="secondary"
          >
            {activeSessions?.length || 0} Active
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          </Badge>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 overflow-hidden flex flex-col pb-3">
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3 py-1 scrollbar-none pr-1">
            {isLoadingActiveSessions ? (
              <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                <p className="text-muted-foreground">Loading live sessions…</p>
              </div>
            ) : hasActiveSessionsError ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-6 text-center">
                <p className="text-muted-foreground">
                  Live sessions could not be loaded.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => refetchActiveSessions()}
                >
                  Try again
                </Button>
              </div>
            ) : !activeSessions || activeSessions.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-6">
                <p className="text-muted-foreground">No active sessions</p>
              </div>
            ) : (
              activeSessions.map((session: Session) => (
                <Card
                  key={session.id}
                  className="flex flex-row items-center justify-between p-3 shrink-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-md">
                      <CodeXml className="size-5 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{session.problem}</p>
                        <Badge variant="secondary" className="text-xs">
                          {session.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 mt-1">
                          <Crown className="size-4 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            {session.host.name}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="size-4 text-muted-foreground" />
                          <span className="text-xs">
                            {session.participant ? "2/2" : "1/2"}
                          </span>
                        </div>
                        {session.participant && !isUserInTheSession(session) ? (
                          <Badge variant="destructive">FULL</Badge>
                        ) : (
                          <Badge variant="default">OPEN</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    {session.participant && !isUserInTheSession(session) ? (
                      <Button disabled variant="outline">
                        Full
                      </Button>
                    ) : (
                      <Button>
                        <Link
                          href={`/session/${session.id}`}
                          className="flex flex-row items-center gap-1"
                        >
                          {isUserInTheSession(session) ? "Rejoin" : "Join"}
                          <ArrowRightIcon className="size-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
