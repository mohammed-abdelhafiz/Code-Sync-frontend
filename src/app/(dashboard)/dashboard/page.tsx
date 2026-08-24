import { currentUser } from "@clerk/nextjs/server";
import { Code2, Sparkles, Zap } from "lucide-react";
import { redirect } from "next/navigation";
import { CreateSession } from "./_components/CreateSession";
import { SessionsDataGrid } from "./_components/SessionsDataGrid";
import { RecentSessions } from "./_components/RecentSessions";

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="flex flex-col gap-6 pb-12 w-full">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card to-card p-6 shadow-lg backdrop-blur-xl shrink-0">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/20 blur-3xl animate-pulse-glow" />
        <div className="pointer-events-none absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative flex size-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-cyan-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              <Code2 className="size-6" />
              <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-2 border-background bg-emerald-400" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  Welcome back, <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">{user.firstName || "Coder"}</span>!
                </h1>
                <Sparkles className="size-5 text-amber-400 animate-pulse" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Collaborate in real-time or practice algorithmic challenges today.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <CreateSession />
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <SessionsDataGrid />

      {/* Past Sessions Grid */}
      <RecentSessions />
    </div>
  );
}

