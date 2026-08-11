import { Navbar } from "@/components/Navbar";
import { auth } from "@clerk/nextjs/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect();
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="container mx-auto flex flex-1 flex-col overflow-hidden p-6 has-[.session-page]:max-w-none has-[.session-page]:p-0">
        {children}
      </div>
    </div>
  );
}
