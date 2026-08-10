import { currentUser } from "@clerk/nextjs/server";
import { Sparkles } from "lucide-react";
import { redirect } from "next/navigation";
import { CreateSession } from "./_components/CreateSession";
import { SessionsDataGrid } from "./_components/SessionsDataGrid";
import { RecentSessions } from "./_components/RecentSessions";

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  return (
    <div className="h-full overflow-y-auto scrollbar-none flex flex-col gap-4 pr-1 pb-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="text-primary" />
            <h1 className="text-2xl font-bold text-primary">
              Welcome back, {user.firstName}!
            </h1>
          </div>
          <p className="text-muted-foreground pl-9">
            Ready to level up your coding skills?
          </p>
        </div>
        <CreateSession />
      </div>
      <SessionsDataGrid />
      <RecentSessions />
    </div>
  );
}
