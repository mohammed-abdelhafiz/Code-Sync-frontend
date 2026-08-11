"use client";
import { ArrowRight, BookOpen, LayoutDashboard, Sparkles } from "lucide-react";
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
  const isProblemPage = path === "/problems";
  return (
    <div className="bg-background/80 sticky top-0 border-b border-primary/20 shadow-lg backdrop-blur-md z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href={"/"}>
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center bg-primary text-primary-foreground rounded-lg p-1 shadow-lg hover:scale-105 transition">
              <Sparkles className="size-5 animate-pulse" />
            </div>
            <span className="text-2xl font-bold text-primary">CodeSync</span>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          {isHomePage ? (
            isSignedIn ? (
              <Link href={"/dashboard"}>
                <Button size="lg" className="group transition hover:scale-105">
                  Get Started
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </Button>
              </Link>
            ) : (
              <SignInButton mode="modal">
                <Button size="lg" className="group transition hover:scale-105">
                  Get Started
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </Button>
              </SignInButton>
            )
          ) : (
            <>
              <Button
                size="lg"
                variant={isDashboardPage ? "default" : "ghost"}
              >
                <Link href={"/dashboard"} className="flex items-center gap-2">
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Link>
              </Button>
              <Button
                size="lg"
                variant={isProblemPage ? "default" : "ghost"}
              >
                <Link href={"/problems"} className="flex items-center gap-2">
                  <BookOpen className="size-4" />
                  Problems
                </Link>
              </Button>
            </>
          )}
          <ThemeToggle />
          {!isHomePage && (
            <div className="ml-2">
              <UserButton />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
