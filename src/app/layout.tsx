import type { Metadata } from "next";
import "./globals.css";
import AppProvider from "@/providers/AppProvider";
import { Outfit, Geist_Mono } from "next/font/google";
import { cn } from "@/lib/utils";

const geistMonoHeading = Geist_Mono({subsets:['latin'],variable:'--font-heading'});

const outfit = Outfit({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Code Sync",
  description: "Collaborative coding sessions and practice problems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full antialiased font-sans", "font-sans", outfit.variable, geistMonoHeading.variable)} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
