"use client";
import { ArrowRight, BookOpen, Code2, LayoutDashboard, Sparkles } from "lucide-react";
import Link from "next/link";
import { SignInButton, useAuth, UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";

export const Navbar = () => {
  const { isSignedIn } = useAuth();
  const path = usePathname();
  const isHomePage = path === "/";
  const isDashboardPage = path === "/dashboard";
  const isProblemPage = path === "/problems" || path.startsWith("/problems/");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/60 shadow-[0_4px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      {/* Decorative top ambient glow line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]">
          <div className="relative flex items-center justify-center size-9 rounded-xl bg-gradient-to-tr from-primary to-violet-500 text-primary-foreground shadow-[0_0_20px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_28px_rgba(99,102,241,0.6)] transition-all duration-300">
            <Code2 className="size-5 transition-transform duration-300 group-hover:rotate-12" />
            <span className="absolute -top-1 -right-1 flex size-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full size-2.5 bg-cyan-400"></span>
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent group-hover:from-primary group-hover:to-cyan-400 transition-all duration-300">
                Code<span className="text-primary font-black">Sync</span>
              </span>
              <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary border border-primary/20">
                v2.0
              </span>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {isHomePage ? (
            isSignedIn ? (
              <Link href="/dashboard">
                <Button className="relative overflow-hidden group shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:shadow-[0_0_30px_rgba(99,102,241,0.55)] transition-all duration-300 hover:scale-105 active:scale-95">
                  <span className="relative z-10 flex items-center gap-2 font-medium">
                    Dashboard
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </Button>
              </Link>
            ) : (
              <SignInButton mode="modal">
                <Button className="relative overflow-hidden group shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:shadow-[0_0_30px_rgba(99,102,241,0.55)] transition-all duration-300 hover:scale-105 active:scale-95">
                  <span className="relative z-10 flex items-center gap-2 font-medium">
                    Get Started Free
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </Button>
              </SignInButton>
            )
          ) : (
            <nav className="flex items-center gap-1.5 bg-muted/40 p-1 rounded-xl border border-border/40 backdrop-blur-md">
              <Link href="/dashboard">
                <Button
                  size="sm"
                  variant={isDashboardPage ? "default" : "ghost"}
                  className={`gap-2 rounded-lg transition-all duration-200 ${
                    isDashboardPage
                      ? "shadow-sm shadow-primary/30"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <LayoutDashboard className="size-4" />
                  <span>Dashboard</span>
                </Button>
              </Link>
              <Link href="/problems">
                <Button
                  size="sm"
                  variant={isProblemPage ? "default" : "ghost"}
                  className={`gap-2 rounded-lg transition-all duration-200 ${
                    isProblemPage
                      ? "shadow-sm shadow-primary/30"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <BookOpen className="size-4" />
                  <span>Practice</span>
                </Button>
              </Link>
            </nav>
          )}

          <div className="h-6 w-[1px] bg-border/60 mx-0.5" />

          <ThemeToggle />

          {!isHomePage && (
            <div className="ml-1 flex items-center">
              <UserButton />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
