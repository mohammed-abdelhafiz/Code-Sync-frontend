import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import AppProvider from "@/providers/AppProvider";

export const metadata: Metadata = {
  title: "Code Sync",
  description: "Collaborative coding sessions and practice problems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">
        <AppProvider>{children}</AppProvider>
        <Toaster richColors />
      </body>
    </html>
  );
}
