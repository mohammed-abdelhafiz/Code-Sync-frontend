import { Navbar } from "@/components/Navbar";
import { auth } from "@clerk/nextjs/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect();
  return (
    <div className="flex flex-col min-h-screen has-[.session-page]:h-screen has-[.session-page]:overflow-hidden">
      <Navbar />
      <main className="container mx-auto flex-1 flex flex-col p-4 sm:p-6 has-[.session-page]:max-w-none has-[.session-page]:p-0 has-[.session-page]:overflow-hidden">
        {children}
      </main>
    </div>
  );
}
