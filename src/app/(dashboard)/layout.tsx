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
      <div className="container mx-auto p-6 flex-1 overflow-hidden flex flex-col">{children}</div>
    </div>
  );
}
